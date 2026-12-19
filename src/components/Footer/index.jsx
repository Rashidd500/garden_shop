import Icon from '../Icon';
import styles from './Footer.module.css';
export default function Footer() {
  return <footer className={styles.footer}>
    <div className="container">
      <div className={styles.contactTitle}><div><span>WE ARE HERE TO HELP</span><h2>Contact</h2></div><p>We will help you find everything you need for your garden</p></div>
      <div className={styles.contactGrid}>
        <div className={styles.contactCards}>
          <a href="tel:+78005553535" className={styles.contactCard}><span><Icon name="phone" /></span><div><small>Call us</small><strong>8 (800) 555-35-35</strong><em>Toll-free</em></div></a>
          <a href="mailto:hello@gardenia.store" className={styles.contactCard}><span><Icon name="mail" /></span><div><small>Email us</small><strong>hello@gardenia.store</strong><em>We will reply within one business day</em></div></a>
          <div className={styles.contactCard}><span><Icon name="clock" /></span><div><small>Opening hours</small><strong>Mon — Sat: 9:00 AM–8:00 PM</strong><em>Sunday: 10:00 AM–6:00 PM</em></div></div>
          <div className={styles.contactAddress}><Icon name="pin" size={19} /><span>12 Garden Street, Moscow<br /><small>Store and pickup point</small></span></div>
        </div>
        <div className={styles.map} role="img" aria-label="Map showing the store location"><div className={styles.mapRoadOne}></div><div className={styles.mapRoadTwo}></div><div className={styles.mapPark}>PARK</div><div className={styles.mapPin}><Icon name="pin" size={28} /></div><div className={styles.mapLabel}>Gardenia</div></div>
      </div>
      <div className={styles.bottom}><a href="/" className={styles.footerLogo}><Icon name="leaf" size={22} /> gardenia</a><span>© {new Date().getFullYear()} Gardenia. Garden and outdoor supplies.</span><a href="#top" onClick={(event) => { event.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Back to top ↑</a></div>
    </div>
  </footer>;
}
