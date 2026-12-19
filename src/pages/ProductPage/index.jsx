import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../../store/slices/cartSlice';
import { fetchProductById, clearCurrentProduct } from '../../store/slices/productsSlice';
import { getImageUrl } from '../../utils/api';
import { formatPrice, getCurrentPrice, getDiscountPercent } from '../../utils/format';
import Breadcrumbs from '../../components/Breadcrumbs';
import LoadingState from '../../components/LoadingState';
import ErrorState from '../../components/ErrorState';
import ProductGrid from '../../components/ProductGrid';
import SectionHeading from '../../components/SectionHeading';
import styles from './ProductPage.module.css';
import fallback from '../../assets/product-placeholder.svg';

export default function ProductPage() {
  const { productId } = useParams();
  const dispatch = useDispatch();
  const { current: product, currentStatus, currentError, items } = useSelector((state) => state.products);
  useEffect(() => { dispatch(fetchProductById(productId)); return () => dispatch(clearCurrentProduct()); }, [dispatch, productId]);
  if (currentStatus === 'loading' || currentStatus === 'idle') return <section className="container page-section"><LoadingState label="Loading product…" /></section>;
  if (currentStatus === 'failed' || !product) return <section className="container page-section"><ErrorState message={currentError || 'Product not found.'} onRetry={() => dispatch(fetchProductById(productId))} /><div className={styles.back}><Link className="text-link" to="/products">← Back to catalogue</Link></div></section>;
  const discount = getDiscountPercent(product);
  const related = items.filter((item) => String(item.id) !== String(product.id)).slice(0, 4);
  return <div className="container page-section">
    <Breadcrumbs items={[{ label: 'All products', to: '/products' }, { label: product.title }]} />
    <div className={styles.product}>
      <div className={styles.image}><img src={getImageUrl(product.image) || fallback} alt={product.title} onError={(event) => { event.currentTarget.src = fallback; }} />{discount > 0 && <span className={styles.discount}>-{discount}%</span>}</div>
      <div className={styles.info}><span className={styles.kicker}>GARDEN ESSENTIAL</span><h1>{product.title}</h1><div className={styles.priceLine}><strong>{formatPrice(getCurrentPrice(product))}</strong>{discount > 0 && <del>{formatPrice(product.price)}</del>}</div><p className={styles.description}>{product.description || 'A practical and reliable helper for garden and plant care. Contact our team for further details and specifications.'}</p><div className={styles.availability}><i /> In stock</div><button className="button" type="button" onClick={() => dispatch(addToCart(product))}>Add to cart <span>→</span></button><div className={styles.delivery}><span>✓</span> Convenient delivery and pickup</div><div className={styles.delivery}><span>✓</span> Help and advice with your choice</div></div>
    </div>
    <div className={styles.descriptionBlock}><h2>Product description</h2><p>{product.description || 'A practical product for comfortable work around your outdoor space. Ideal for regular garden care.'}</p></div>
    {related.length > 0 && <section className={styles.related}><SectionHeading title="You may also like" link={<Link className="text-link" to="/products">All products →</Link>} /><ProductGrid products={related} /></section>}
  </div>;
}
