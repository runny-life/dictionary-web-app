import styles from './ThemeToggle.module.scss';
import MoonIcon from '@/components/Icons/MoonIcon.jsx';
import { useTheme } from '@/hooks/useTheme.js';

function ThemeToggle() {
  const { isDark, onCheckedToggleTheme } = useTheme();

  return (
    <label className={styles.themeToggle}>
      <input
        className={styles.input}
        type="checkbox"
        role="switch"
        aria-label="Toggle dark theme"
        checked={isDark}
        onChange={onCheckedToggleTheme}
      />
      <span className={styles.toggle}></span>
      <MoonIcon />
    </label>
  );
}

export default ThemeToggle;
