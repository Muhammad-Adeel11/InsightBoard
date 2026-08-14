import styles from './LoadingState.module.css';

const LoadingState = () => {
  return (
    <div className={styles.wrapper}>
      <div className={styles.spinner} />
      <p className={styles.text}>Loading dashboard data...</p>
    </div>
  );
};

export default LoadingState;
