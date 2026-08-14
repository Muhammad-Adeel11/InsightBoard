import { DATE_FILTERS } from '../utils/aggregate.js';
import styles from './DateFilter.module.css';

const DateFilter = ({ value, onChange }) => {
  return (
    <div className={styles.wrapper} role="group" aria-label="Date range filter">
      {DATE_FILTERS.map((filter) => {
        const isActive = filter.value === value;
        return (
          <button
            key={filter.value}
            type="button"
            className={`${styles.pill} ${isActive ? styles.active : ''}`}
            onClick={() => onChange(filter.value)}
            aria-pressed={isActive}
          >
            {filter.label}
          </button>
        );
      })}
    </div>
  );
};

export default DateFilter;
