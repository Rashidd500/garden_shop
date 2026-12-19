import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import Breadcrumbs from '../../components/Breadcrumbs';
import SectionHeading from '../../components/SectionHeading';
import ProductGrid from '../../components/ProductGrid';
import LoadingState from '../../components/LoadingState';
import ErrorState from '../../components/ErrorState';
import { fetchCategoryProducts } from '../../store/slices/productsSlice';
import styles from './CategoryProductsPage.module.css';

export default function CategoryProductsPage() {
  const { categoryId } = useParams();
  const dispatch = useDispatch();
  const { categoryItems, category, categoryStatus, categoryError, activeCategoryId } = useSelector((state) => state.products);
  const categories = useSelector((state) => state.categories.items);
  useEffect(() => { dispatch(fetchCategoryProducts(categoryId)); }, [dispatch, categoryId]);
  const title = category?.title || categories.find((item) => String(item.id) === String(categoryId))?.title || 'Category products';
  const loading = categoryStatus === 'loading' || activeCategoryId !== String(categoryId);
  return <section className="container page-section">
    <Breadcrumbs items={[{ label: 'Categories', to: '/categories' }, { label: title }]} />
    <div className={styles.top}><div><SectionHeading title={title} description="Products in this category" /></div><Link to="/categories" className="text-link">← All categories</Link></div>
    {loading ? <LoadingState label="Loading category products…" /> : categoryStatus === 'failed' ? <ErrorState message={categoryError} onRetry={() => dispatch(fetchCategoryProducts(categoryId))} /> : categoryItems.length ? <ProductGrid products={categoryItems} /> : <div className="empty-state"><h3>No products in this category yet</h3><p>Browse other sections of the catalogue.</p><Link to="/products" className="button">All products</Link></div>}
  </section>;
}
