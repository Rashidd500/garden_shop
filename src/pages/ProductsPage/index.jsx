import { useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams, Link } from 'react-router-dom';
import Breadcrumbs from '../../components/Breadcrumbs';
import SectionHeading from '../../components/SectionHeading';
import ProductGrid from '../../components/ProductGrid';
import LoadingState from '../../components/LoadingState';
import ErrorState from '../../components/ErrorState';
import { fetchProducts } from '../../store/slices/productsSlice';
import { getDiscountPercent, getCurrentPrice } from '../../utils/format';
import styles from './ProductsPage.module.css';

export default function ProductsPage() {
  const dispatch = useDispatch();
  const [params, setParams] = useSearchParams();
  const { items, status, error } = useSelector((state) => state.products);
  const search = params.get('search') || '';
  const sort = params.get('sort') || 'popular';
  const filtered = useMemo(() => {
    const normalized = search.trim().toLocaleLowerCase('ru');
    const result = items.filter((product) => String(product.title || '').toLocaleLowerCase('ru').includes(normalized));
    if (sort === 'price-asc') result.sort((a, b) => getCurrentPrice(a) - getCurrentPrice(b));
    if (sort === 'price-desc') result.sort((a, b) => getCurrentPrice(b) - getCurrentPrice(a));
    if (sort === 'discount') result.sort((a, b) => getDiscountPercent(b) - getDiscountPercent(a));
    return result;
  }, [items, search, sort]);
  const changeSort = (value) => { const next = new URLSearchParams(params); if (value === 'popular') next.delete('sort'); else next.set('sort', value); setParams(next); };

  return <section className="container page-section">
    <Breadcrumbs items={[{ label: 'All products' }]} />
    <SectionHeading title={search ? `Search: “${search}”` : 'All products'} description={`${items.length} products in catalogue`} />
    <div className={styles.toolbar}><label>Sort by <select value={sort} onChange={(event) => changeSort(event.target.value)}><option value="popular">Default</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option><option value="discount">Biggest discount</option></select></label><Link to="/products/sale" className={styles.saleLink}>Discounted items →</Link></div>
    {(status === 'idle' || status === 'loading') && !items.length ? <LoadingState label="Loading products…" /> : status === 'failed' ? <ErrorState message={error} onRetry={() => dispatch(fetchProducts())} /> : filtered.length ? <ProductGrid products={filtered} /> : <div className="empty-state"><h3>No products found</h3><p>Try changing your search query.</p><button className="button" type="button" onClick={() => setParams({})}>Show all products</button></div>}
  </section>;
}
