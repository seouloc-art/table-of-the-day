import { useMemo, useState } from 'react';
import { useMeals } from '../hooks/useMeals';
import Loading from '../components/Loading';
import ErrorState from '../components/ErrorState';
import EmptyState from '../components/EmptyState';
import FilterTabs from '../components/FilterTabs';
import MealList from '../components/MealList';

const FILTERS = [
  { value: 'all', label: '전체' },
  { value: 'domestic', label: '국내' },
  { value: 'overseas', label: '국외' },
];

export default function MealListPage() {
  const { meals, loading, error, refetch } = useMeals();
  const [filter, setFilter] = useState('all');

  const filteredMeals = useMemo(() => {
    if (filter === 'all') return meals;
    return meals.filter((meal) => meal.region_type === filter);
  }, [meals, filter]);

  return (
    <div>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '12px',
          marginBottom: '20px',
        }}
      >
        <div>
          <h1 style={{ margin: '0 0 4px', fontSize: '26px' }}>식탁 목록</h1>
          <p style={{ margin: 0, fontSize: '14px', color: '#6b5e54' }}>
            내돈내산 솔직한 식사 기록들
          </p>
        </div>

        <FilterTabs options={FILTERS} value={filter} onChange={setFilter} />
      </div>

      {loading && <Loading message="식탁 기록을 불러오는 중..." />}

      {!loading && error && <ErrorState message={error} onRetry={refetch} />}

      {!loading && !error && filteredMeals.length === 0 && (
        <EmptyState
          message={
            meals.length === 0
              ? '아직 기록된 식탁이 없어요. 첫 번째 한 끼를 남겨보세요!'
              : '선택한 지역에 아직 기록된 식탁이 없어요.'
          }
          actionLabel={meals.length === 0 ? '첫 식탁 기록하기' : undefined}
          actionTo={meals.length === 0 ? '/tables/new' : undefined}
        />
      )}

      {!loading && !error && filteredMeals.length > 0 && (
        <MealList meals={filteredMeals} />
      )}
    </div>
  );
}