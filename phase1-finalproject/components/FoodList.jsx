"use client"
import { useState } from 'react';
import styles from '../styles/Home.module.css';

export default function FoodList() {
  const initialFoods = [
    { name: 'Poutine', liked: false },
    { name: 'Butter Tart', liked: false },
    { name: 'Peameal Bacon Sandwich', liked: false },
    { name: 'Toronto-style Pizza', liked: false }
  ];

  const [foods, setFoods] = useState(initialFoods);

  const toggleLike = (index) => {
    const newFoods = [...foods];
    newFoods[index].liked = !newFoods[index].liked;
    setFoods(newFoods);
  };

  return (
    <div className={styles.foodlist}>
      <h2>Popular Foods</h2>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {foods.map((food, index) => (
          <li key={index} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0' }}>
            {food.name}
            <button onClick={() => toggleLike(index)} style={{ background: food.liked ? '#ffcccb' : '#c8e6c9', border: 'none', borderRadius: '5px', padding: '4px 10px', cursor: 'pointer' }}>
              {food.liked ? 'Liked ❤️' : 'Like 🤍'}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}