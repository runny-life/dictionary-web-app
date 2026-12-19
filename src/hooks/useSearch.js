import { useState } from 'react';

export function useSearch() {
  const [value, setValue] = useState('');
  const [isEmpty, setIsEmpty] = useState(false);

  const onSubmit = (event, call) => {
    event.preventDefault();

    const word = value.trim();

    if (word) {
      call(word);
    } else {
      setIsEmpty(true);
    }
  };

  return { value, setValue, isEmpty, setIsEmpty, onSubmit };
}
