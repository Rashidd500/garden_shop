import { Link } from 'react-router-dom';
import styles from './NotFoundPage.module.css';
export default function NotFoundPage() {
  return <section className={`container ${styles.page}`}><div className={styles.number}>4<span>0</span>4</div><h1>Page Not Found</h1><p>Looks like this page got lost in the garden. Let’s go back to the homepage.</p><Link to="/" className="button">Back to home →</Link></section>;
}
