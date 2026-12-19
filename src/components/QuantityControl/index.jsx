import Icon from '../Icon';
import styles from './QuantityControl.module.css';
export default function QuantityControl({ value, onChange, compact = false }) {
  return <div className={`${styles.control} ${compact ? styles.compact : ''}`}>
    <button type="button" aria-label="Decrease quantity" disabled={value <= 1} onClick={() => onChange(Math.max(1, value - 1))}><Icon name="minus" size={14} /></button>
    <span>{value}</span>
    <button type="button" aria-label="Increase quantity" disabled={value >= 99} onClick={() => onChange(Math.min(99, value + 1))}><Icon name="plus" size={14} /></button>
  </div>;
}
