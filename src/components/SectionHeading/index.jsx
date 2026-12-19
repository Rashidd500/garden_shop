import styles from './SectionHeading.module.css';
export default function SectionHeading({ title, description, link, children }) {
  return <div className={styles.heading}><div><h2>{title}</h2>{description && <p>{description}</p>}</div>{link || children}</div>;
}
