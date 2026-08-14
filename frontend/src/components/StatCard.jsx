import { FiArrowUp, FiArrowDown } from 'react-icons/fi';
import styles from './StatCard.module.css';

const StatCard = ({ icon: Icon, label, value, change, accent = 'primary' }) => {
  const hasChange = typeof change === 'number' && Number.isFinite(change);
  const isPositive = hasChange && change >= 0;

  return (
    <div className={styles.card}>
      <div className={`${styles.iconWrap} ${styles[accent]}`}>
        <Icon size={20} />
      </div>

      <div className={styles.content}>
        <p className={styles.label}>{label}</p>
        <p className={styles.value}>{value}</p>

        {hasChange && (
          <span className={`${styles.change} ${isPositive ? styles.positive : styles.negative}`}>
            {isPositive ? <FiArrowUp size={13} /> : <FiArrowDown size={13} />}
            {Math.abs(change).toFixed(1)}%
            <span className={styles.changeLabel}>vs previous period</span>
          </span>
        )}
      </div>
    </div>
  );
};

export default StatCard;
