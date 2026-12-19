import ProductCard from '../ProductCard';
import styles from './ProductGrid.module.css';
export default function ProductGrid({ products = [] }) {
  if (!products.length) return <div className={styles.empty}>There are no products here yet.</div>;
  return <div className={styles.grid}>{products.map((product) => <ProductCard key={product.id} product={product} />)}</div>;
}
