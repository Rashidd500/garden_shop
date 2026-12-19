import { useMemo, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Icon from '../Icon';
import styles from './Header.module.css';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState('');
  const cartItems = useSelector((state) => state.cart.items);
  const cartCount = useMemo(() => cartItems.reduce((sum, item) => sum + item.quantity, 0), [cartItems]);
  const navigate = useNavigate();
  const closeMenu = () => setMenuOpen(false);
  const handleSearch = (event) => {
    event.preventDefault();
    const value = query.trim();
    navigate(value ? `/products?search=${encodeURIComponent(value)}` : '/products');
    closeMenu();
  };

  return <header className={styles.header}>
    <div className={styles.topline}><div className="container"><span>Everything for your garden and outdoor living</span><div><span>Delivery available</span><a href="tel:+78005553535">8 (800) 555-35-35</a></div></div></div>
    <div className={`container ${styles.mainRow}`}>
      <Link to="/" className={styles.logo} onClick={closeMenu}><span className={styles.logoMark}><Icon name="leaf" size={27} /></span><span>garden<span>ia</span><small>GARDEN &amp; HOME</small></span></Link>
      <form className={styles.search} onSubmit={handleSearch}><Icon name="search" size={18} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search products..." aria-label="Search products" /><button type="submit">Search</button></form>
      <Link to="/cart" className={styles.cartLink}><span className={styles.cartIcon}><Icon name="cart" size={21} />{cartCount > 0 && <b>{cartCount}</b>}</span><span>Shopping cart</span></Link>
      <button className={styles.menuButton} type="button" aria-label="Open menu" onClick={() => setMenuOpen((value) => !value)}><Icon name={menuOpen ? 'close' : 'menu'} size={25} /></button>
    </div>
    <nav className={`${styles.nav} ${menuOpen ? styles.navOpen : ''}`}>
      <div className="container">
        <NavLink to="/" end className={({ isActive }) => isActive ? styles.active : undefined} onClick={closeMenu}>Home</NavLink>
        <NavLink to="/categories" className={({ isActive }) => isActive ? styles.active : undefined} onClick={closeMenu}>Categories</NavLink>
        <NavLink to="/products" className={({ isActive }) => isActive ? styles.active : undefined} onClick={closeMenu}>All products</NavLink>
        <NavLink to="/products/sale" className={({ isActive }) => isActive ? styles.active : undefined} onClick={closeMenu}>Discounted items</NavLink>
      </div>
    </nav>
  </header>;
}
