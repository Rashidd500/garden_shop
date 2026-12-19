import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../store/slices/cartSlice';
import { getImageUrl } from '../../utils/api';
import { formatPrice, getCurrentPrice, getDiscountPercent } from '../../utils/format';
import styles from './ProductCard.module.css';
import fallback from '../../assets/product-placeholder.svg';

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const discount = getDiscountPercent(product);
  return <article className={styles.card}>
    <Link to={`/products/${product.id}`} className={styles.photo} aria-label={`View ${product.title}`}>
      <img src={getImageUrl(product.image) || fallback} alt={product.title} loading="lazy" onError={(event) => { event.currentTarget.src = fallback; }} />
      {discount > 0 && <span className={styles.discount}>-{discount}%</span>}
    </Link>
    <div className={styles.body}>
      <Link to={`/products/${product.id}`} className={styles.title}>{product.title}</Link>
      <div className={styles.prices}><strong>{formatPrice(getCurrentPrice(product))}</strong>{discount > 0 && <del>{formatPrice(product.price)}</del>}</div>
      <button type="button" className={styles.addButton} onClick={() => dispatch(addToCart(product))}>Add to cart</button>
    </div>
  </article>;
}
