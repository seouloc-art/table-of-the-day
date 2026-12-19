export default function FilterTabs({ options, value, onChange }) {
  return (
    <div style={{ display: 'flex', gap: '6px' }}>
      {options.map((item) => {
        const isActive = value === item.value;
        return (
          <button
            key={item.value}
            type="button"
            onClick={() => onChange(item.value)}
            style={{
              border: isActive ? '1px solid #c26a3d' : '1px solid #e6ddd0',
              backgroundColor: isActive ? '#c26a3d' : '#ffffff',
              color: isActive ? '#ffffff' : '#5a4d43',
              padding: '8px 16px',
              borderRadius: '999px',
              fontSize: '14px',
              fontWeight: '700',
              cursor: 'pointer',
            }}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}