import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <p>© {new Date().getFullYear()} InsightBoard — Sales Analytics Dashboard</p>
      <p className={styles.stack}>Built with React, Express &amp; Recharts</p>
    </footer>
  );
};

export default Footer;
