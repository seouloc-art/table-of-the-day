export default function MapSection({ name, address }) {
  const searchQuery = address.trim();
  const encodedQuery = encodeURIComponent(searchQuery);

  const embedUrl = `https://maps.google.com/maps?q=${encodedQuery}&z=16&output=embed`;
  const searchUrl = `https://www.google.com/maps/search/?api=1&query=${encodedQuery}`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodedQuery}`;

  return (
    <section
      style={{
        marginTop: '28px',
        paddingTop: '24px',
        borderTop: '1px solid #ece4d8',
      }}
    >
      <h2 style={{ margin: '0 0 8px', fontSize: '18px', color: '#2f261f' }}>
        📍 위치 안내
      </h2>
      <p style={{ margin: '0 0 14px', fontSize: '14px', color: '#6b5e54' }}>
        {address}
      </p>

      <div
        style={{
          width: '100%',
          height: '280px',
          borderRadius: '12px',
          overflow: 'hidden',
          border: '1px solid #e6ddd0',
          backgroundColor: '#f5efe6',
          marginBottom: '12px',
        }}
      >
        <iframe
          title={`${name} 위치 지도`}
          src={embedUrl}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
        <a
          href={searchUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            flex: 1,
            minWidth: '160px',
            textAlign: 'center',
            textDecoration: 'none',
            backgroundColor: '#c26a3d',
            color: '#ffffff',
            padding: '11px 16px',
            borderRadius: '10px',
            fontSize: '14px',
            fontWeight: '700',
          }}
        >
          구글 지도에서 핀 보기
        </a>
        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            flex: 1,
            minWidth: '160px',
            textAlign: 'center',
            textDecoration: 'none',
            backgroundColor: '#ffffff',
            color: '#c26a3d',
            border: '1px solid #c26a3d',
            padding: '11px 16px',
            borderRadius: '10px',
            fontSize: '14px',
            fontWeight: '700',
          }}
        >
          길찾기 열기
        </a>
      </div>
    </section>
  );
}