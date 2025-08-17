import styles from '../styles/Home.module.css';

export default function Nav() {
  return (
    <nav className={styles.nav}>
      <a href="/">Home</a> | <a href="/about">About</a> | <a href="/resturants">Restaurants</a>
    </nav>
  );
}