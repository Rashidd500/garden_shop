import { Link } from 'react-router-dom';
import styles from './HeroBanner.module.css';
export default function HeroBanner() {
  return <section className={styles.hero}>
    <div className={styles.content}><span className={styles.eyebrow}>EVERYTHING FOR YOUR GARDEN</span><h1>Amazing deals on<br /><em>garden products</em></h1><p>Tools, equipment and useful essentials that make caring for your plants easier.</p><Link to="/products" className="button button--light">Shop now <span>→</span></Link><div className={styles.note}><i></i> Everything for your garden in one place</div></div>
    <div className={styles.visual}><div className={styles.visualCard}><img src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=900&q=85" alt="Green plants and garden tools" /></div><div className={styles.roundText}>GROW<br />WITH LOVE</div></div>
  </section>;
}
