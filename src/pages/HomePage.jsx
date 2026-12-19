import { Link } from 'react-router';

export default function HomePage() {
  return (
    <div
      style={{
        backgroundColor: '#ffffff',
        border: '1px solid #e6ddd0',
        borderRadius: '16px',
        padding: '40px 32px',
        textAlign: 'center',
      }}
    >
      <p
        style={{
          margin: '0 0 8px',
          fontSize: '13px',
          fontWeight: '700',
          letterSpacing: '0.1em',
          color: '#c26a3d',
        }}
      >
        TABLE OF THE DAY
      </p>
      <h1 style={{ margin: '0 0 16px', fontSize: '36px', color: '#2f261f' }}>
        그 날의 식탁
      </h1>
      <p
        style={{
          margin: '0 auto 28px',
          maxWidth: '480px',
          lineHeight: '1.7',
          color: '#6b5e54',
          wordBreak: 'keep-all',
        }}
      >
        좋았던 한 끼도, 아쉬웠던 한 끼도.
        <br />
        내돈내산 사진과 메뉴표, 한줄평을 차곡차곡 모으는
        <br />
        식사 다이어리
      </p>

      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          flexWrap: 'wrap',
          gap: '8px',
          marginBottom: '28px',
        }}
      >
        {['국내 · 국외 기록', '메뉴표 보관', '구글 지도 안내'].map((label) => (
          <span
            key={label}
            style={{
              backgroundColor: '#f5efe6',
              color: '#5a4d43',
              padding: '6px 14px',
              borderRadius: '999px',
              fontSize: '13px',
              fontWeight: '600',
            }}
          >
            {label}
          </span>
        ))}
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '12px' }}>
        <Link
          to="/tables"
          style={{
            textDecoration: 'none',
            backgroundColor: '#c26a3d',
            color: '#ffffff',
            padding: '12px 22px',
            borderRadius: '10px',
            fontSize: '15px',
            fontWeight: '700',
          }}
        >
          식탁 목록 보기
        </Link>
        <Link
          to="/tables/new"
          style={{
            textDecoration: 'none',
            backgroundColor: '#ffffff',
            color: '#c26a3d',
            border: '1px solid #c26a3d',
            padding: '12px 22px',
            borderRadius: '10px',
            fontSize: '15px',
            fontWeight: '700',
          }}
        >
          새 식탁 기록하기
        </Link>
      </div>
    </div>
  );
}