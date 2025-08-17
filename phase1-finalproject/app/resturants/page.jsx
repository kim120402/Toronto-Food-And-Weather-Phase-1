"use client"
import styles from "../../styles/Home.module.css";
import { useState } from "react";

export default function RestaurantsPage() {
  const [restaurants] = useState([
    "The Drake Hotel",
    "St. Lawrence Market",
    "Kensington Market Eats",
    "Chinatown Food Street",
  ]);

  return (
    <div className={styles.container}>
      <h1>Top Toronto Restaurants</h1>
      <ul>
        {restaurants.map((rest, index) => (
          <li key={index}>{rest}</li>
        ))}
      </ul>
    </div>
  );
}