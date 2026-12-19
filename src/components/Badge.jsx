export default function Badge({ children, bg = '#f5efe6', color = '#5a4d43' }) {
  return (
    <span
      style={{
        backgroundColor: bg,
        color,
        fontSize: '12px',
        fontWeight: '700',
        padding: '4px 10px',
        borderRadius: '999px',
      }}
    >
      {children}
    </span>
  );
}