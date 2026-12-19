import { useDispatch, useSelector } from 'react-redux';
import Breadcrumbs from '../../components/Breadcrumbs';
import SectionHeading from '../../components/SectionHeading';
import CategoryCard from '../../components/CategoryCard';
import LoadingState from '../../components/LoadingState';
import ErrorState from '../../components/ErrorState';
import { fetchCategories } from '../../store/slices/categoriesSlice';
import styles from './CategoriesPage.module.css';
export default function CategoriesPage() {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state) => state.categories);
  return <section className="container page-section">
    <Breadcrumbs items={[{ label: 'Categories' }]} />
    <SectionHeading title="Product categories" description="Choose a category and find everything for your garden." />
    {(status === 'idle' || status === 'loading') && !items.length ? <LoadingState label="Loading categories…" /> : status === 'failed' ? <ErrorState message={error} onRetry={() => dispatch(fetchCategories())} /> : <div className={styles.grid}>{items.map((category) => <CategoryCard key={category.id} category={category} />)}</div>}
  </section>;
}
