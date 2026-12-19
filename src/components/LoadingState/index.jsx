import styles from './LoadingState.module.css';
export default function LoadingState({ label = 'Loading…' }) { return <div className={styles.state}><span className={styles.spinner} /><p>{label}</p></div>; }
