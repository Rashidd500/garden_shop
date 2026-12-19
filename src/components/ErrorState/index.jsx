import styles from './ErrorState.module.css';
export default function ErrorState({ message, onRetry }) { return <div className={styles.state}><span className={styles.mark}>!</span><h3>Unable to load data</h3><p>{message || 'An unexpected error occurred.'}</p>{onRetry && <button className="button" type="button" onClick={onRetry}>Try again</button>}</div>; }
