import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { api } from '../../utils/api';
import { emailPattern, phonePattern, requiredMessage } from '../../utils/validation';
import styles from './CouponForm.module.css';

export default function CouponForm() {
  const [result, setResult] = useState({ status: 'idle', message: '' });
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({ mode: 'onTouched' });
  const onSubmit = async (data) => {
    setResult({ status: 'idle', message: '' });
    try {
      const response = await api.sendSale(data);
      if (response?.status === 'ERR') throw new Error(response.message || 'Unable to send the request.');
      setResult({ status: 'success', message: 'Your request has been sent! Thank you for choosing Gardenia.' });
      reset();
    } catch (error) { setResult({ status: 'error', message: error.message }); }
  };
  return <section className={styles.banner}>
    <div className={styles.copy}><span>A GIFT FOR NEW CUSTOMERS</span><h2>5% off<br />your first order</h2><p>Leave your details and we will send you a discount code for your first purchase.</p></div>
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
      <label>Your name<input className="field" placeholder="Enter your name" {...register('name', { required: requiredMessage, minLength: { value: 2, message: 'At least 2 characters' } })} /></label>{errors.name && <span className="form-error">{errors.name.message}</span>}
      <label>Phone<input className="field" placeholder="+7 (___) ___-__-__" {...register('phone', { required: requiredMessage, pattern: phonePattern })} /></label>{errors.phone && <span className="form-error">{errors.phone.message}</span>}
      <label>Email<input className="field" placeholder="mail@example.com" {...register('email', { required: requiredMessage, pattern: emailPattern })} /></label>{errors.email && <span className="form-error">{errors.email.message}</span>}
      <button className="button button--light" disabled={isSubmitting}>{isSubmitting ? 'Sending…' : 'Get discount'}</button>
      {result.message && <p className={result.status === 'success' ? styles.success : styles.error}>{result.message}</p>}
      <small>By clicking the button, you agree to the processing of your personal data.</small>
    </form>
  </section>;
}
