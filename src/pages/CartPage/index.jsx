import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import { api, getImageUrl } from '../../utils/api';
import productPlaceholder from '../../assets/product-placeholder.svg';
import { formatPrice, getCurrentPrice } from '../../utils/format';
import { clearCart, removeFromCart, updateQuantity } from '../../store/slices/cartSlice';
import { emailPattern, phonePattern, requiredMessage } from '../../utils/validation';
import Breadcrumbs from '../../components/Breadcrumbs';
import QuantityControl from '../../components/QuantityControl';
import Icon from '../../components/Icon';
import styles from './CartPage.module.css';

export default function CartPage() {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);
  const [sendError, setSendError] = useState('');
  const [orderDone, setOrderDone] = useState(false);
  const total = useMemo(() => items.reduce((sum, item) => sum + getCurrentPrice(item) * item.quantity, 0), [items]);
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({ mode: 'onTouched' });

  const onSubmit = async (customer) => {
    setSendError('');
    const order = {
      customer,
      products: items.map((item) => ({ id: item.id, title: item.title, price: getCurrentPrice(item), quantity: item.quantity })),
      total,
      createdAt: new Date().toISOString(),
    };
    try {
      const response = await api.sendOrder(order);
      if (response?.status === 'ERR') throw new Error(response.message || 'The server did not accept the order.');
      dispatch(clearCart());
      reset();
      setOrderDone(true);
    } catch (error) { setSendError(error.message || 'Unable to submit the order.'); }
  };

  return <section className="container page-section">
    <Breadcrumbs items={[{ label: 'Shopping cart' }]} />
    <div className={styles.titleRow}><h1 className="page-title">Shopping cart</h1>{items.length > 0 && <span>{totalCount} {totalCount === 1 ? 'item' : 'items'}</span>}</div>
    {orderDone ? <div className={styles.successPanel}><span className={styles.successIcon}><Icon name="check" size={28} /></span><h2>Thank you for your order!</h2><p>Your order request has been sent. Our team will contact you to confirm the details.</p><Link to="/products" className="button">Continue shopping</Link></div> : items.length === 0 ? <div className={styles.empty}><div className={styles.emptyIcon}><Icon name="cart" size={36} /></div><h2>Your shopping cart is empty</h2><p>Add products from the catalogue to place an order.</p><Link to="/products" className="button">Start shopping</Link></div> : <div className={styles.layout}>
      <div className={styles.itemsColumn}>
        <div className={styles.itemsHeader}><strong>Product</strong><strong>Quantity</strong><strong>Total</strong></div>
        {items.map((item) => <article className={styles.cartItem} key={item.id}>
          <Link to={`/products/${item.id}`} className={styles.itemImage}><img src={getImageUrl(item.image) || productPlaceholder} alt={item.title} onError={(event) => { event.currentTarget.src = productPlaceholder; }} /></Link>
          <div className={styles.itemInfo}><Link to={`/products/${item.id}`} className={styles.itemTitle}>{item.title}</Link><span>{formatPrice(getCurrentPrice(item))} / pc.</span><button type="button" className={styles.removeMobile} onClick={() => dispatch(removeFromCart(item.id))}>Remove</button></div>
          <QuantityControl value={item.quantity} compact onChange={(quantity) => dispatch(updateQuantity({ id: item.id, quantity }))} />
          <strong className={styles.itemTotal}>{formatPrice(getCurrentPrice(item) * item.quantity)}</strong>
          <button type="button" className={styles.remove} aria-label={`Remove ${item.title}`} onClick={() => dispatch(removeFromCart(item.id))}><Icon name="trash" size={17} /></button>
        </article>)}
        <Link to="/products" className={styles.continue}>← Continue shopping</Link>
      </div>
      <aside className={styles.summary}>
        <h2>Order details</h2>
        <div className={styles.summaryLine}><span>Products ({totalCount})</span><strong>{formatPrice(total)}</strong></div>
        <div className={styles.summaryLine}><span>Delivery</span><strong>Free</strong></div>
        <div className={styles.divider}></div>
        <div className={styles.totalLine}><span>Total</span><strong>{formatPrice(total)}</strong></div>
        <form onSubmit={handleSubmit(onSubmit)} className={styles.orderForm}>
          <h3>Checkout</h3>
          <label>Full name<input className="field" placeholder="Enter your name" {...register('name', { required: requiredMessage, minLength: { value: 2, message: 'At least 2 characters' } })} /></label>{errors.name && <span className="form-error">{errors.name.message}</span>}
          <label>Phone<input className="field" placeholder="+7 (___) ___-__-__" {...register('phone', { required: requiredMessage, pattern: phonePattern })} /></label>{errors.phone && <span className="form-error">{errors.phone.message}</span>}
          <label>Email<input className="field" placeholder="mail@example.com" {...register('email', { required: requiredMessage, pattern: emailPattern })} /></label>{errors.email && <span className="form-error">{errors.email.message}</span>}
          <label>Delivery address<input className="field" placeholder="City, street, house" {...register('address', { required: requiredMessage, minLength: { value: 5, message: 'Please enter a more detailed address' } })} /></label>{errors.address && <span className="form-error">{errors.address.message}</span>}
          <label>Comment (optional)<textarea className="field" placeholder="Order notes" {...register('comment')} /></label>
          {sendError && <p className={styles.sendError}>{sendError}</p>}
          <button className="button" type="submit" disabled={isSubmitting}>{isSubmitting ? 'Submitting…' : 'Place order'}</button>
          <small>By clicking the button, you confirm that the information is correct.</small>
        </form>
      </aside>
    </div>}
  </section>;
}
