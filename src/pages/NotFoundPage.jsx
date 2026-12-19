import { Link } from 'react-router';

export default function NotFoundPage() {
  return (
    <div
      style={{
        backgroundColor: '#ffffff',
        border: '1px solid #e6ddd0',
        borderRadius: '16px',
        padding: '48px 32px',
        textAlign: 'center',
      }}
    >
      <p
        style={{
          margin: '0 0 8px',
          fontSize: '42px',
          fontWeight: '800',
          color: '#c26a3d',
        }}
      >
        404
      </p>
      <h1 style={{ margin: '0 0 12px', fontSize: '22px' }}>
        찾으시는 식탁이 없어요
      </h1>
      <p style={{ margin: '0 0 24px', color: '#6b5e54' }}>
        주소를 잘못 입력하셨거나 사라진 페이지입니다.
      </p>
      <Link
        to="/"
        style={{
          display: 'inline-block',
          textDecoration: 'none',
          backgroundColor: '#c26a3d',
          color: '#ffffff',
          padding: '10px 20px',
          borderRadius: '8px',
          fontWeight: '700',
        }}
      >
        홈으로 돌아가기
      </Link>
    </div>
  );
}