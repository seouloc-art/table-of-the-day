export default function ErrorState({
  message = '요청에 실패했습니다. 다시 시도하세요.',
  onRetry,
}) {
  return (
    <div
      style={{
        backgroundColor: '#fff5f5',
        border: '1px solid #f0c2c2',
        borderRadius: '16px',
        padding: '40px 24px',
        textAlign: 'center',
      }}
    >
      <p style={{ margin: '0 0 8px', fontSize: '28px' }}>⚠️</p>
      <p
        style={{
          margin: '0 0 16px',
          fontSize: '15px',
          fontWeight: '600',
          color: '#a33232',
        }}
      >
        {message}
      </p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          style={{
            backgroundColor: '#a33232',
            color: '#ffffff',
            border: 'none',
            borderRadius: '8px',
            padding: '10px 18px',
            fontSize: '14px',
            fontWeight: '700',
            cursor: 'pointer',
          }}
        >
          다시 시도
        </button>
      )}
    </div>
  );
}