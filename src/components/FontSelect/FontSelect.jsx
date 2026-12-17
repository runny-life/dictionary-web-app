import { useFont } from '@/hooks/useFont.js';
import { FONTS } from '@/constants/fonts.js';
import styles from './FontSelect.module.scss';
import arrowDownIcon from '@/assets/images/icon-arrow-down.svg';
import { useDropdown } from '@/hooks/useDropdown.js';

function FontSelect() {
  const { currentFont, onClickSelectButton } = useFont();
  const { open, rootRef, buttonRef, onClickToggleDropdown, close } = useDropdown();

  return (
    <div className={styles.fontSelect} ref={rootRef}>
      <button
        className={styles.buttonControl}
        type="button"
        onClick={onClickToggleDropdown}
        aria-expanded={open}
        ref={buttonRef}
      >
        {currentFont.label}
        <img src={arrowDownIcon} alt="" />
      </button>
      <div className={styles.dropdown}>
        <ul className={styles.list} role="list">
          {FONTS.map((item) => (
            <li key={item.value}>
              <button
                className={styles.buttonSelect}
                type="button"
                onClick={() => {
                  onClickSelectButton(item);
                  close();
                }}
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
