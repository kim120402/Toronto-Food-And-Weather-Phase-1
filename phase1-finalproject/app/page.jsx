import FoodList from "../components/FoodList";
import Weather from "../components/Weather";
import styles from "../styles/Home.module.css";

export default function HomePage() {
  return (
    <main className={styles.main}>
      <Weather />
      <FoodList />
    </main>
  );
}