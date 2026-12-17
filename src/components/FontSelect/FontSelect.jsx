import styles from './FontSelect.module.scss';
import { useEffect, useRef, useState } from 'react';
import arrowDownIcon from '@/assets/images/icon-arrow-down.svg';

const FONTS_NAME = [
  { label: 'Sans Serif', value: 'sans' },
  { label: 'Serif', value: 'serif' },
  { label: 'Mono', value: 'mono' },
];

function FontSelect() {
  const [currentFont, setCurrentFont] = useState(FONTS_NAME[0]);
  const [open, setOpen] = useState(false);

  const rootRef = useRef(null);
  const buttonRef = useRef(null);

  const onClickOpenDropdown = () => setOpen((prevState) => !prevState);

  const onClickSelectButton = (nameFont) => {
    setOpen(false);
    setCurrentFont(nameFont);
  };

  const focusButton = () => {
    buttonRef.current?.focus();
  };

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event) => {
      if (!rootRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        focusButton();
      }
    };

    document.documentElement.addEventListener('pointerdown', handlePointerDown);
    document.documentElement.addEventListener('keydown', handleKeyDown);

    return () => {
      document.documentElement.removeEventListener('pointerdown', handlePointerDown);
      document.documentElement.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  useEffect(() => {
    document.documentElement.setAttribute('data-font', currentFont.value);
  }, [currentFont]);

  return (
    <div className={styles.fontSelect} ref={rootRef}>
      <button
        className={styles.buttonControl}
        type="button"
        onClick={onClickOpenDropdown}
        aria-expanded={open}
        ref={buttonRef}
      >
        {currentFont.label}
        <img src={arrowDownIcon} alt="" />
      </button>
      <div className={styles.dropdown}>
        <ul className={styles.list} role="list">
          {FONTS_NAME.map((item) => (
            <li key={item.value}>
              <button
                className={styles.buttonSelect}
                type="button"
                onClick={() => onClickSelectButton(item)}
                aria-current={currentFont.value === item.value}
                data-font={item.value}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default FontSelect;
