import { useCallback, useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
// 전체 식탁 목록 조회 및 loading / error / refetch 상태 관리를 담당하는 커스텀 훅
export function useMeals() {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchMeals = useCallback(async () => {
    setLoading(true);
    setError('');

    const { data, error: fetchError } = await supabase
      .from('meals')
      .select('*')
      .order('created_at', { ascending: false });

    if (fetchError) {
      console.error('목록 불러오기 오류:', fetchError.message);
      setError('식탁 목록을 불러오지 못했어요. 다시 시도해 주세요.');
      setMeals([]);
    } else {
      setMeals(data ?? []);
    }

    setLoading(false);
  }, []);

  useEffect(() => {
    fetchMeals();
  }, [fetchMeals]);

  return { meals, loading, error, refetch: fetchMeals };
}