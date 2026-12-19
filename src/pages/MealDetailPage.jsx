import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { supabase } from '../lib/supabase';
import { useMealDetail } from '../hooks/useMealDetail';
import Loading from '../components/Loading';
import ErrorState from '../components/ErrorState';
import EmptyState from '../components/EmptyState';
import MapSection from '../components/MapSection';
import { useToast } from '../context/ToastContext';
const VERDICT_META = {
  again: { label: '또 갈 곳', bg: '#e8f5e9', color: '#2e6b38' },
  soso: { label: '무난함', bg: '#f5efe6', color: '#6b5e54' },
  pass: { label: '패스', bg: '#fdecea', color: '#a33232' },
};

export default function MealDetailPage() {
  const { showToast } = useToast();

  const { id } = useParams();
  const navigate = useNavigate();
  const { meal, loading, error, refetch } = useMealDetail(id);

  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');

  const handleDelete = async () => {
    const confirmed = window.confirm('정말 이 식탁 기록을 삭제할까요?');
    if (!confirmed) return;

    setDeleting(true);
    setDeleteError('');

    const { error: removeError } = await supabase
      .from('meals')
      .delete()
      .eq('id', id);

    setDeleting(false);

    if (removeError) {
    console.error('삭제 오류:', removeError.message);
    setDeleteError('삭제하지 못했어요. 잠시 후 다시 시도해 주세요.');
    showToast('삭제하지 못했어요. 잠시 후 다시 시도해 주세요.', 'error'); // ← 40번 줄 아래에 추가
    return;
  }

  showToast('식탁 기록이 삭제되었어요.'); // ← 44번 줄 위에 추가
  navigate('/tables');
};

  if (loading) {
    return <Loading message="식탁 정보를 불러오는 중..." />;
  }

  if (error) {
    return <ErrorState message={error} onRetry={refetch} />;
  }

  if (!meal) {
    return (
      <EmptyState
        message="찾으시는 식탁 기록이 없어요."
        actionLabel="목록으로 돌아가기"
        actionTo="/tables"
      />
    );
  }

  const verdict = VERDICT_META[meal.verdict] || VERDICT_META.again;
  const createdDate = new Date(meal.created_at).toLocaleDateString('ko-KR');

  return (
    <div
      style={{
        backgroundColor: '#ffffff',
        border: '1px solid #e6ddd0',
        borderRadius: '16px',
        padding: '32px',
      }}
    >
      <Link
        to="/tables"
        style={{
          display: 'inline-block',
          marginBottom: '20px',
          textDecoration: 'none',
          fontSize: '14px',
          fontWeight: '600',
          color: '#7a6c61',
        }}
      >
        ← 식탁 목록으로
      </Link>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          marginBottom: '12px',
          flexWrap: 'wrap',
        }}
      >
        <span
          style={{
            backgroundColor:
              meal.region_type === 'domestic' ? '#eef3fb' : '#fff3e0',
            color: meal.region_type === 'domestic' ? '#2c5b9e' : '#a85d00',
            fontSize: '12px',
            fontWeight: '700',
            padding: '4px 10px',
            borderRadius: '999px',
          }}
        >
          {meal.region_type === 'domestic' ? '국내' : '국외'}
        </span>
        <span
          style={{
            backgroundColor: verdict.bg,
            color: verdict.color,
            fontSize: '12px',
            fontWeight: '700',
            padding: '4px 10px',
            borderRadius: '999px',
          }}
        >
          {verdict.label}
        </span>
        <span style={{ fontSize: '12px', color: '#9c8e82' }}>
          {createdDate} 기록
        </span>
      </div>

      <h1 style={{ margin: '0 0 12px', fontSize: '28px', color: '#2f261f' }}>
        {meal.name}
      </h1>

      <p
        style={{
          margin: '0 0 20px',
          padding: '16px 18px',
          borderRadius: '12px',
          backgroundColor: '#faf7f2',
          color: '#4a3d34',
          fontSize: '16px',
          lineHeight: '1.6',
          whiteSpace: 'pre-line',
        }}
      >
        “{meal.one_line_review}”
      </p>

      {/* 내돈내산 음식 사진 */}
      {meal.food_photo_url && (
        <section style={{ marginBottom: '24px' }}>
          <h2 style={{ margin: '0 0 8px', fontSize: '18px', color: '#2f261f' }}>
            🍽️ 내돈내산 사진
          </h2>
          <a
            href={meal.food_photo_url}
            target="_blank"
            rel="noopener noreferrer"
            style={{ display: 'block' }}
          >
            <img
              src={meal.food_photo_url}
              alt={`${meal.name} 내돈내산 사진`}
              style={{
                display: 'block',
                width: '100%',
                maxHeight: '420px',
                objectFit: 'cover',
                borderRadius: '12px',
                border: '1px solid #e6ddd0',
              }}
            />
          </a>
          <p style={{ margin: '6px 0 0', fontSize: '12px', color: '#8a7c70' }}>
            사진을 누르면 새 창에서 크게 볼 수 있어요.
          </p>
        </section>
      )}

      {/* 메뉴표 사진 */}
      {meal.menu_photo_url && (
        <section style={{ marginBottom: '12px' }}>
          <h2 style={{ margin: '0 0 8px', fontSize: '18px', color: '#2f261f' }}>
            📋 메뉴표
          </h2>
          <a
            href={meal.menu_photo_url}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'block',
              backgroundColor: '#faf7f2',
              borderRadius: '12px',
              border: '1px solid #e6ddd0',
              overflow: 'hidden',
            }}
          >
            <img
              src={meal.menu_photo_url}
              alt={`${meal.name} 메뉴표`}
              style={{
                display: 'block',
                width: '100%',
                maxHeight: '480px',
                objectFit: 'contain',
              }}
            />
          </a>
          <p style={{ margin: '6px 0 0', fontSize: '12px', color: '#8a7c70' }}>
            가격이 작으면 사진을 눌러 크게 보세요!
          </p>
        </section>
      )}

      <MapSection name={meal.name} address={meal.address} />

      {deleteError && (
        <div
          style={{
            marginTop: '20px',
            padding: '12px 14px',
            borderRadius: '10px',
            backgroundColor: '#fff5f5',
            border: '1px solid #f0c2c2',
            color: '#a33232',
            fontSize: '14px',
            fontWeight: '600',
          }}
        >
          {deleteError}
        </div>
      )}

      <div
        style={{
          marginTop: '28px',
          paddingTop: '20px',
          borderTop: '1px solid #ece4d8',
          display: 'flex',
          gap: '10px',
        }}
      >
        <Link
          to={`/tables/${meal.id}/edit`}
          style={{
            flex: 1,
            textAlign: 'center',
            textDecoration: 'none',
            backgroundColor: '#f5efe6',
            color: '#2f261f',
            padding: '12px 18px',
            borderRadius: '10px',
            fontSize: '15px',
            fontWeight: '700',
          }}
        >
          수정하기
        </Link>
        <button
          type="button"
          onClick={handleDelete}
          disabled={deleting}
          style={{
            flex: 1,
            backgroundColor: deleting ? '#e6a5a0' : '#ffffff',
            color: '#b83227',
            border: '1px solid #e6b8b4',
            padding: '12px 18px',
            borderRadius: '10px',
            fontSize: '15px',
            fontWeight: '700',
            cursor: deleting ? 'not-allowed' : 'pointer',
          }}
        >
          {deleting ? '삭제 중...' : '삭제하기'}
        </button>
      </div>
    </div>
  );
}