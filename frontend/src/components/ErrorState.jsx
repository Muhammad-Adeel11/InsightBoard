import { FiAlertTriangle } from 'react-icons/fi';
import styles from './ErrorState.module.css';

const ErrorState = ({ message, onRetry }) => {
  return (
    <div className={styles.wrapper}>
      <div className={styles.iconWrap}>
        <FiAlertTriangle size={22} />
      </div>
      <h3 className={styles.title}>Couldn't load dashboard data</h3>
      <p className={styles.message}>{message || 'Something went wrong while reaching the server.'}</p>
      <button type="button" className={styles.retryButton} onClick={onRetry}>
        Try Again
      </button>
    </div>
  );
};

export default ErrorState;
