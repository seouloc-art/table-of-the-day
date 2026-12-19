import MealCard from './MealCard';

export default function MealList({ meals }) {
  return (
    <div style={{ display: 'grid', gap: '14px' }}>
      {meals.map((meal) => (
        <MealCard key={meal.id} meal={meal} />
      ))}
    </div>
  );
}