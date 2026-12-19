import { memo } from 'react';
import { Link } from 'react-router';
import Badge from './Badge';

const VERDICT_META = {
  again: { label: '또 갈 곳', bg: '#e8f5e9', color: '#2e6b38' },
  soso: { label: '무난함', bg: '#f5efe6', color: '#6b5e54' },
  pass: { label: '패스', bg: '#fdecea', color: '#a33232' },
};

function MealCard({ meal }) {
  const verdict = VERDICT_META[meal.verdict] || VERDICT_META.again;
  const isDomestic = meal.region_type === 'domestic';

  return (
    <Link
      to={`/tables/${meal.id}`}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '16px',
        textDecoration: 'none',
        color: 'inherit',
        backgroundColor: '#ffffff',
        border: '1px solid #e6ddd0',
        borderRadius: '16px',
        padding: '20px 22px',
      }}
    >
      <div style={{ minWidth: 0, flex: 1 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            marginBottom: '10px',
            flexWrap: 'wrap',
          }}
        >
          <Badge
            bg={isDomestic ? '#eef3fb' : '#fff3e0'}
            color={isDomestic ? '#2c5b9e' : '#a85d00'}
          >
            {isDomestic ? '국내' : '국외'}
          </Badge>
          <Badge bg={verdict.bg} color={verdict.color}>
            {verdict.label}
          </Badge>
        </div>

        <h2 style={{ margin: '0 0 6px', fontSize: '19px' }}>{meal.name}</h2>
        <p
          style={{
            margin: '0 0 8px',
            fontSize: '15px',
            color: '#4a3d34',
            lineHeight: '1.5',
          }}
        >
          {meal.one_line_review}
        </p>
        <p style={{ margin: 0, fontSize: '13px', color: '#8a7c70' }}>
          📍 {meal.address}
        </p>
      </div>

      {meal.food_photo_url && (
        <img
          src={meal.food_photo_url}
          alt={meal.name}
          style={{
            width: '92px',
            height: '92px',
            borderRadius: '12px',
            objectFit: 'cover',
            flexShrink: 0,
            border: '1px solid #e6ddd0',
          }}
        />
      )}
    </Link>
  );
}
export default memo(MealCard);