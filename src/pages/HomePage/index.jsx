import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import HeroBanner from '../../components/HeroBanner';
import SectionHeading from '../../components/SectionHeading';
import CategoryCard from '../../components/CategoryCard';
import ProductGrid from '../../components/ProductGrid';
import CouponForm from '../../components/CouponForm';
import LoadingState from '../../components/LoadingState';
import ErrorState from '../../components/ErrorState';
import { fetchProducts } from '../../store/slices/productsSlice';
import { fetchCategories } from '../../store/slices/categoriesSlice';
import { getDiscountPercent } from '../../utils/format';
import styles from './HomePage.module.css';

export default function HomePage() {
  const dispatch = useDispatch();
  const { items: categories, status: categoriesStatus, error: categoriesError } = useSelector((state) => state.categories);
  const { items: products, status: productsStatus, error: productsError } = useSelector((state) => state.products);
  const discounted = products.filter((product) => getDiscountPercent(product) > 0);
  const bestProducts = products.slice(0, 4);
  const retry = () => { dispatch(fetchProducts()); dispatch(fetchCategories()); };

  return <div className="container">
    <div className={styles.heroWrap}><HeroBanner /></div>
    <section className="page-section">
      <SectionHeading title="Categories" description="Everything you need for your garden and outdoor space" link={<Link className="text-link" to="/categories">All categories →</Link>} />
      {(categoriesStatus === 'idle' || categoriesStatus === 'loading') && !categories.length ? <LoadingState label="Loading categories…" /> : categoriesStatus === 'failed' ? <ErrorState message={categoriesError} onRetry={() => dispatch(fetchCategories())} /> : <div className={styles.categoryGrid}>{categories.slice(0, 4).map((category) => <CategoryCard key={category.id} category={category} />)}</div>}
    </section>
    <section className={styles.couponWrap}><CouponForm /></section>
    <section className="page-section">
      <SectionHeading title="Popular products" description="Useful essentials selected for your garden" link={<Link className="text-link" to="/products">All products →</Link>} />
      {(productsStatus === 'idle' || productsStatus === 'loading') && !products.length ? <LoadingState label="Loading products…" /> : productsStatus === 'failed' ? <ErrorState message={productsError} onRetry={retry} /> : <ProductGrid products={bestProducts} />}
    </section>
    <section className={styles.greenNote}><div><span>GARDENIA — YOUR GARDEN PARTNER</span><h2>Make every season<br />a fruitful one</h2><p>Practical tools and equipment for everyone who loves gardening and values their time.</p><Link to="/categories" className="button">Browse categories →</Link></div><div className={styles.noteImage}><img src="https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=800&q=80" alt="A beautiful green garden" loading="lazy" /></div></section>
    <section className="page-section">
      <SectionHeading title="Discounted items" description="Great deals for your garden" link={<Link className="text-link" to="/products/sale">View all deals →</Link>} />
      {(productsStatus === 'idle' || productsStatus === 'loading') && !products.length ? <LoadingState /> : productsStatus === 'failed' ? <ErrorState message={productsError} onRetry={retry} /> : <ProductGrid products={discounted.slice(0, 4)} />}
    </section>
  </div>;
}
