import styles from './Header.module.scss';
import LogoIcon from '@/components/Icons/LogoIcon.jsx';
import ThemeToggle from '@/components/ThemeToggle/ThemeToggle.jsx';
import FontSelect from '@/components/FontSelect/FontSelect.jsx';

function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <p className={styles.logoTitle}>Logo Dictionary</p>
        <LogoIcon />
      </div>
      <div className={styles.actions}>
        <FontSelect />
        <hr className={styles.separator} />
        <ThemeToggle />
      </div>
    </header>
  );
}

export default Header;
