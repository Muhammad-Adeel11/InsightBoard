import styles from './ChartCard.module.css';

const ChartCard = ({ title, subtitle, children, height = 320 }) => {
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h3 className={styles.title}>{title}</h3>
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
      </div>
      <div className={styles.chartArea} style={{ height }}>
        {children}
      </div>
    </div>
  );
};

export default ChartCard;
