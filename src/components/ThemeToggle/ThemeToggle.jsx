import styles from './ThemeToggle.module.scss';
import MoonIcon from '@/components/Icons/MoonIcon.jsx';

function ThemeToggle() {
  return (
    <label className={styles.themeToggle}>
      <input
        className={styles.input}
        type="checkbox"
        role="switch"
        aria-label="Toggle dark theme"
      />
      <span className={styles.toggle}></span>
      <MoonIcon />
    </label>
  );
}

export default ThemeToggle;
