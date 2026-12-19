import { useEffect, useRef, useState } from 'react';

export function useDictionary() {
  const [status, setStatus] = useState('idle'); // idle | loading | success | notFound | error
  const [data, setData] = useState(null);

  const controllerRef = useRef(null);

  const search = async (word) => {
    controllerRef.current?.abort();

    const controller = new AbortController();
    controllerRef.current = controller;

    setStatus('loading');

    try {
      const response = await fetch(
        `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`,
        { signal: controller.signal },
      );

      if (response.status === 404) {
        setStatus('notFound');
        return;
      }

      if (!response.ok) {
        throw new Error(`Error: ${response.status}`);
      }

      const json = await response.json();

      setData(json[0]);
      setStatus('success');
    } catch (err) {
      if (err.name === 'AbortError') return;
      setStatus('error');
    }
  };

  useEffect(() => {
    return () => {
      controllerRef.current?.abort();
    };
  }, []);

  return { status, data, search };
}
