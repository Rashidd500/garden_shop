import { Link } from 'react-router-dom';
import { getImageUrl } from '../../utils/api';
import styles from './CategoryCard.module.css';
import fallback from '../../assets/category-placeholder.svg';
export default function CategoryCard({ category }) {
  return <Link to={`/categories/${category.id}`} className={styles.card}>
    <div className={styles.imageWrap}><img src={getImageUrl(category.image) || fallback} alt={category.title} loading="lazy" onError={(event) => { event.currentTarget.src = fallback; }} /><span className={styles.arrow}>↗</span></div>
    <h3>{category.title}</h3>
  </Link>;
}
