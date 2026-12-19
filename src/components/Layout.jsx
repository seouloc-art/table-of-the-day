import { NavLink, Outlet } from 'react-router';

const navLinkStyle = ({ isActive }) => ({
  textDecoration: 'none',
  fontSize: '14px',
  fontWeight: isActive ? '700' : '500',
  color: isActive ? '#c26a3d' : '#6b5e54',
  padding: '6px 12px',
  borderRadius: '999px',
  backgroundColor: isActive ? '#f5efe6' : 'transparent',
});

export default function Layout() {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#faf7f2' }}>
      {/* 모든 방에 똑같이 뜨는 맨 위 공통 간판 */}
      <header
        style={{
          borderBottom: '1px solid #e6ddd0',
          backgroundColor: '#ffffff',
          padding: '16px 24px',
        }}
      >
        <div
          style={{
            maxWidth: '720px',
            margin: '0 auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px',
          }}
        >
          <NavLink
            to="/"
            style={{
              textDecoration: 'none',
              display: 'flex',
              alignItems: 'baseline',
              gap: '10px',
            }}
          >
            <span
              style={{
                fontSize: '20px',
                fontWeight: '800',
                letterSpacing: '0.06em',
                color: '#c26a3d',
              }}
            >
              TABLE OF THE DAY
            </span>
            <span style={{ fontSize: '14px', color: '#7a6c61' }}>
              그 날의 식탁
            </span>
          </NavLink>

          {/* 메뉴 버튼 3개 */}
          <nav style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <NavLink to="/" end style={navLinkStyle}>
              홈
            </NavLink>
            <NavLink to="/tables" end style={navLinkStyle}>
              식탁 목록
            </NavLink>
            <NavLink to="/tables/new" style={navLinkStyle}>
              + 기록하기
            </NavLink>
          </nav>
        </div>
      </header>

      {/* 방마다 바뀌는 알맹이가 끼워지는 자리 */}
      <main
        style={{
          maxWidth: '720px',
          margin: '0 auto',
          padding: '48px 24px',
        }}
      >
        <Outlet />
      </main>
    </div>
  );
}