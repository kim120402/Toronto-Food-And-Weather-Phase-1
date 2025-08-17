import '../styles/globals.css';
import Nav from '../components/Nav';
import styles from '../styles/Home.module.css';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header className={styles.header}>
          <h1 className={styles.title}>Toronto Food And Weather</h1>
          <Nav />
        </header>
        <main className={styles.container}>
          {children}
        </main>
      </body>
    </html>
  );
}