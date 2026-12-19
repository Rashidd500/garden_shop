import { Link } from 'react-router-dom';
import styles from './Breadcrumbs.module.css';
export default function Breadcrumbs({ items = [] }) {
  return <nav className={styles.breadcrumbs} aria-label="Breadcrumbs"><Link to="/">Home</Link>{items.map((item, index) => <span key={`${item.label}-${index}`}><i>/</i>{item.to ? <Link to={item.to}>{item.label}</Link> : <strong>{item.label}</strong>}</span>)}</nav>;
}
