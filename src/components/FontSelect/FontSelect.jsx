import styles from './FontSelect.module.scss';
import { useEffect, useState } from 'react';
import arrowDownIcon from '@/assets/images/icon-arrow-down.svg';

const FONTS_NAME = [
  { label: 'Sans Serif', value: 'sans' },
  { label: 'Serif', value: 'serif' },
  { label: 'Mono', value: 'mono' },
];

function FontSelect() {
  const [currentFont, setCurrentFont] = useState(FONTS_NAME[0]);
  const [open, setOpen] = useState(false);

  const onClickOpenDropdown = () => setOpen((prevState) => !prevState);

  const onClickSelectButton = (nameFont) => {
    setOpen(false);
    setCurrentFont(nameFont);
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-font', currentFont.value);
  }, [currentFont]);

  return (
    <div className={styles.fontSelect}>
      <button
        className={styles.buttonControl}
        type="button"
        onClick={onClickOpenDropdown}
        aria-expanded={open}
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
