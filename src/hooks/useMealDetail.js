import { useCallback, useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
// 특정 id 단건 조회(useCallback으로 참조 안정화) — 상세 페이지와 수정 페이지에서 공용으로 재사용
export function useMealDetail(id) {
  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchMealDetail = useCallback(async () => {
    if (!/^\d+$/.test(String(id ?? ''))) {
      setMeal(null);
      setError('');
      setLoading(false);
      return;
    }

    setLoading(true);
    setError('');

    const { data, error: fetchError } = await supabase
      .from('meals')
      .select('*')
      .eq('id', id)
      .maybeSingle();

    if (fetchError) {
      console.error('상세 불러오기 오류:', fetchError.message);
      setError('식탁 정보를 불러오지 못했어요. 다시 시도해 주세요.');
      setMeal(null);
    } else {
      setMeal(data);
    }

    setLoading(false);
  }, [id]);

  useEffect(() => {
    fetchMealDetail();
  }, [fetchMealDetail]);

  return { meal, loading, error, refetch: fetchMealDetail };
}