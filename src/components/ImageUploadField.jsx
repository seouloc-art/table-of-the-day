import { useRef } from 'react';

export default function ImageUploadField({
  id,
  label,
  helperText,
  previewUrl,
  onFileSelect,
  onClear,
  error,
  disabled = false,
  fit = 'cover',
}) {
  const inputRef = useRef(null);

  const handleChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      onFileSelect(file);
    }
  };

  const handleClear = () => {
    if (inputRef.current) {
      inputRef.current.value = '';
    }
    onClear();
  };

  return (
    <div style={{ marginBottom: '18px' }}>
      <label
        htmlFor={id}
        style={{
          display: 'block',
          marginBottom: '6px',
          fontSize: '14px',
          fontWeight: '700',
          color: '#4a3d34',
        }}
      >
        {label}
      </label>

      {helperText && (
        <p style={{ margin: '0 0 8px', fontSize: '12px', color: '#8a7c70' }}>
          {helperText}
        </p>
      )}

      <input
        ref={inputRef}
        id={id}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif"
        onChange={handleChange}
        disabled={disabled}
        style={{
          display: 'block',
          width: '100%',
          padding: '10px',
          borderRadius: '10px',
          border: '1px dashed #c9b8a3',
          backgroundColor: '#faf7f2',
          fontSize: '14px',
          color: '#4a3d34',
          cursor: disabled ? 'not-allowed' : 'pointer',
        }}
      />

      {error && (
        <p
          style={{
            margin: '6px 0 0',
            fontSize: '13px',
            color: '#c0392b',
            fontWeight: '600',
          }}
        >
          {error}
        </p>
      )}

      {previewUrl && (
        <div
          style={{
            marginTop: '10px',
            borderRadius: '12px',
            overflow: 'hidden',
            border: '1px solid #e6ddd0',
            backgroundColor: '#faf7f2',
          }}
        >
          <img
            src={previewUrl}
            alt={`${label} 미리보기`}
            style={{
              display: 'block',
              width: '100%',
              maxHeight: '240px',
              objectFit: fit,
            }}
          />
          <div
            style={{
              padding: '8px 12px',
              borderTop: '1px solid #e6ddd0',
              backgroundColor: '#ffffff',
              textAlign: 'right',
            }}
          >
            <button
              type="button"
              onClick={handleClear}
              disabled={disabled}
              style={{
                border: '1px solid #e6b8b4',
                backgroundColor: '#ffffff',
                color: '#b83227',
                borderRadius: '6px',
                padding: '5px 12px',
                fontSize: '13px',
                fontWeight: '600',
                cursor: disabled ? 'not-allowed' : 'pointer',
              }}
            >
              사진 지우기
            </button>
          </div>
        </div>
      )}
    </div>
  );
}