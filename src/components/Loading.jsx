export default function Loading({ message = '불러오는 중입니다...' }) {
  return (
    <div
      style={{
        backgroundColor: '#ffffff',
        border: '1px solid #e6ddd0',
        borderRadius: '16px',
        padding: '48px 24px',
        textAlign: 'center',
        color: '#6b5e54',
      }}
    >
      <p style={{ margin: '0 0 8px', fontSize: '28px' }}>⏳</p>
      <p style={{ margin: 0, fontSize: '15px', fontWeight: '600' }}>{message}</p>
    </div>
  );
}