import { useDispatch, useSelector } from 'react-redux';
import Breadcrumbs from '../../components/Breadcrumbs';
import SectionHeading from '../../components/SectionHeading';
import ProductGrid from '../../components/ProductGrid';
import LoadingState from '../../components/LoadingState';
import ErrorState from '../../components/ErrorState';
import { fetchProducts } from '../../store/slices/productsSlice';
import { getDiscountPercent } from '../../utils/format';
import styles from './SaleProductsPage.module.css';
export default function SaleProductsPage() {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state) => state.products);
  const discounted = items.filter((product) => getDiscountPercent(product) > 0).sort((a, b) => getDiscountPercent(b) - getDiscountPercent(a));
  return <section className={`container page-section ${styles.salePage}`}>
    <Breadcrumbs items={[{ label: 'Discounted items' }]} />
    <SectionHeading title="Discounted items" description="Get useful products for your garden at special prices." />
    {(status === 'idle' || status === 'loading') && !items.length ? <LoadingState /> : status === 'failed' ? <ErrorState message={error} onRetry={() => dispatch(fetchProducts())} /> : <ProductGrid products={discounted} />}
  </section>;
}
