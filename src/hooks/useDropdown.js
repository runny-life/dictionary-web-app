import { useCallback, useEffect, useRef, useState } from 'react';

export function useDropdown() {
  const [open, setOpen] = useState(false);

  const rootRef = useRef(null);
  const buttonRef = useRef(null);

  const onClickToggleDropdown = () =>
    setOpen((prevState) => {
      return !prevState;
    });

  const focusButton = () => {
    buttonRef.current?.focus();
  };

  const close = useCallback(() => {
    setOpen(false);
    focusButton();
  }, []);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event) => {
      if (!rootRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        close();
      }
    };

    document.documentElement.addEventListener('pointerdown', handlePointerDown);
    document.documentElement.addEventListener('keydown', handleKeyDown);

    return () => {
      document.documentElement.removeEventListener('pointerdown', handlePointerDown);
      document.documentElement.removeEventListener('keydown', handleKeyDown);
    };
  }, [close, open]);

  return { open, rootRef, buttonRef, onClickToggleDropdown, close };
}
