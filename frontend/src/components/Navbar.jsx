import { FiBarChart2 } from 'react-icons/fi';
import styles from './Navbar.module.css';

const Navbar = () => {
  return (
    <header className={styles.navbar}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <span className={styles.logo}>
            <FiBarChart2 size={18} />
          </span>
          <span className={styles.name}>InsightBoard</span>
        </div>
        <span className={styles.badge}>Sales Analytics</span>
      </div>
    </header>
  );
};

export default Navbar;
