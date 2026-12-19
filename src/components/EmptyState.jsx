import { Link } from 'react-router';

export default function EmptyState({
  message = '아직 등록된 식탁이 없어요.',
  actionLabel,
  actionTo,
}) {
  return (
    <div
      style={{
        backgroundColor: '#ffffff',
        border: '1px dashed #d6c8b6',
        borderRadius: '16px',
        padding: '48px 24px',
        textAlign: 'center',
      }}
    >
      <p style={{ margin: '0 0 8px', fontSize: '28px' }}>🍽️</p>
      <p style={{ margin: '0 0 18px', fontSize: '15px', color: '#6b5e54' }}>
        {message}
      </p>
      {actionLabel && actionTo && (
        <Link
          to={actionTo}
          style={{
            display: 'inline-block',
            textDecoration: 'none',
            backgroundColor: '#c26a3d',
            color: '#ffffff',
            padding: '10px 20px',
            borderRadius: '8px',
            fontSize: '14px',
            fontWeight: '700',
          }}
        >
          {actionLabel}
        </Link>
      )}
    </div>
  );
}