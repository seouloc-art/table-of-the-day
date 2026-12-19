import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { supabase } from '../lib/supabase';
import { uploadPhoto } from '../lib/uploadPhoto';
import { useMealDetail } from '../hooks/useMealDetail';
import Loading from '../components/Loading';
import ErrorState from '../components/ErrorState';
import EmptyState from '../components/EmptyState';
import ImageUploadField from '../components/ImageUploadField';
import { useToast } from '../context/ToastContext';

const MAX_FILE_SIZE = 5 * 1024 * 1024;

const inputStyle = {
  width: '100%',
  padding: '12px 14px',
  borderRadius: '10px',
  border: '1px solid #d6c8b6',
  fontSize: '15px',
  color: '#2f261f',
  backgroundColor: '#ffffff',
};

const labelStyle = {
  display: 'block',
  marginBottom: '6px',
  fontSize: '14px',
  fontWeight: '700',
  color: '#4a3d34',
};

const errorTextStyle = {
  margin: '6px 0 0',
  fontSize: '13px',
  color: '#c0392b',
  fontWeight: '600',
};

export default function MealEditPage() {
  const { showToast } = useToast();
  const { id } = useParams();
  const navigate = useNavigate();
  const { meal, loading, error, refetch } = useMealDetail(id);

  const [name, setName] = useState('');
  const [regionType, setRegionType] = useState('domestic');
  const [address, setAddress] = useState('');
  const [verdict, setVerdict] = useState('again');
  const [oneLineReview, setOneLineReview] = useState('');

  const [existingFoodUrl, setExistingFoodUrl] = useState('');
  const [existingMenuUrl, setExistingMenuUrl] = useState('');
  const [foodFile, setFoodFile] = useState(null);
  const [foodNewPreview, setFoodNewPreview] = useState('');
  const [menuFile, setMenuFile] = useState(null);
  const [menuNewPreview, setMenuNewPreview] = useState('');
  const [photoErrors, setPhotoErrors] = useState({ food: '', menu: '' });

  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!meal) return;
    setName(meal.name ?? '');
    setRegionType(meal.region_type ?? 'domestic');
    setAddress(meal.address ?? '');
    setVerdict(meal.verdict ?? 'again');
    setOneLineReview(meal.one_line_review ?? '');
    setExistingFoodUrl(meal.food_photo_url ?? '');
    setExistingMenuUrl(meal.menu_photo_url ?? '');
    setFoodFile(null);
    setMenuFile(null);
  }, [meal]);

  useEffect(() => {
    if (!foodFile) {
      setFoodNewPreview('');
      return;
    }
    const url = URL.createObjectURL(foodFile);
    setFoodNewPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [foodFile]);

  useEffect(() => {
    if (!menuFile) {
      setMenuNewPreview('');
      return;
    }
    const url = URL.createObjectURL(menuFile);
    setMenuNewPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [menuFile]);

  const checkImageFile = (file) => {
    if (!file.type.startsWith('image/')) {
      return '이미지 파일(JPG, PNG, WebP, GIF)만 올릴 수 있어요.';
    }
    if (file.size > MAX_FILE_SIZE) {
      return '사진 크기는 5MB 이하만 올릴 수 있어요.';
    }
    return '';
  };

  const handleFoodSelect = (file) => {
    const fileError = checkImageFile(file);
    if (fileError) {
      setPhotoErrors((prev) => ({ ...prev, food: fileError }));
      return;
    }
    setPhotoErrors((prev) => ({ ...prev, food: '' }));
    setFoodFile(file);
  };

  const handleMenuSelect = (file) => {
    const fileError = checkImageFile(file);
    if (fileError) {
      setPhotoErrors((prev) => ({ ...prev, menu: fileError }));
      return;
    }
    setPhotoErrors((prev) => ({ ...prev, menu: '' }));
    setMenuFile(file);
  };

  const validate = () => {
    const nextErrors = {};
    if (!name.trim()) nextErrors.name = '가게 이름을 입력해 주세요.';
    if (!address.trim()) {
      nextErrors.address = '구글 지도에 쓸 주소를 입력해 주세요.';
    }
    if (!oneLineReview.trim()) {
      nextErrors.oneLineReview = '솔직한 한줄 식사평을 입력해 주세요.';
    }
    return nextErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');

    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      let foodPhotoUrl = existingFoodUrl || null;
      let menuPhotoUrl = existingMenuUrl || null;

      if (foodFile) {
        foodPhotoUrl = await uploadPhoto(foodFile, 'food');
      }
      if (menuFile) {
        menuPhotoUrl = await uploadPhoto(menuFile, 'menu');
      }

      const { error: updateError } = await supabase
        .from('meals')
        .update({
          name: name.trim(),
          region_type: regionType,
          address: address.trim(),
          verdict,
          one_line_review: oneLineReview.trim(),
          food_photo_url: foodPhotoUrl,
          menu_photo_url: menuPhotoUrl,
        })
        .eq('id', id);

      if (updateError) {
      console.error('수정 오류:', updateError.message);
      throw new Error('수정에 실패했어요. 잠시 후 다시 시도해 주세요.');
    }

    showToast('식탁 기록이 수정되었어요!'); // ← 178번 줄 바로 위에 추가
    navigate(`/tables/${id}`);
  } catch (err) {
    setSubmitError(
      err.message || '수정에 실패했어요. 잠시 후 다시 시도해 주세요.'
    );
    showToast(err.message || '수정에 실패했어요. 잠시 후 다시 시도해 주세요.', 'error'); // ← 182번 줄 바로 아래에 추가
  } finally {
    setSubmitting(false);
  }
  };

  const choiceButtonStyle = (isSelected) => ({
    flex: 1,
    padding: '10px 12px',
    borderRadius: '10px',
    border: isSelected ? '2px solid #c26a3d' : '1px solid #d6c8b6',
    backgroundColor: isSelected ? '#fdf3ec' : '#ffffff',
    color: isSelected ? '#c26a3d' : '#5a4d43',
    fontWeight: isSelected ? '700' : '500',
    fontSize: '14px',
    cursor: 'pointer',
  });

  if (loading) {
    return <Loading message="수정할 식탁 정보를 불러오는 중..." />;
  }

  if (error) {
    return <ErrorState message={error} onRetry={refetch} />;
  }

  if (!meal) {
    return (
      <EmptyState
        message="수정하려는 식탁 기록을 찾을 수 없어요."
        actionLabel="목록으로 돌아가기"
        actionTo="/tables"
      />
    );
  }

  return (
    <div
      style={{
        backgroundColor: '#ffffff',
        border: '1px solid #e6ddd0',
        borderRadius: '16px',
        padding: '32px',
      }}
    >
      <h1 style={{ margin: '0 0 6px', fontSize: '24px' }}>식탁 기록 수정하기</h1>
      <p style={{ margin: '0 0 24px', color: '#6b5e54', fontSize: '14px' }}>
        바뀐 내용을 고치고 저장하면 상세 화면에 바로 반영돼요.
      </p>

      {submitError && (
        <div
          style={{
            marginBottom: '20px',
            padding: '12px 14px',
            borderRadius: '10px',
            backgroundColor: '#fff5f5',
            border: '1px solid #f0c2c2',
            color: '#a33232',
            fontSize: '14px',
            fontWeight: '600',
          }}
        >
          {submitError}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <div style={{ marginBottom: '18px' }}>
          <label htmlFor="edit-meal-name" style={labelStyle}>
            가게 이름 *
          </label>
          <input
            id="edit-meal-name"
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
            }}
            style={inputStyle}
          />
          {errors.name && <p style={errorTextStyle}>{errors.name}</p>}
        </div>

        <div style={{ marginBottom: '18px' }}>
          <span style={labelStyle}>구분 *</span>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              type="button"
              onClick={() => setRegionType('domestic')}
              style={choiceButtonStyle(regionType === 'domestic')}
            >
              국내
            </button>
            <button
              type="button"
              onClick={() => setRegionType('overseas')}
              style={choiceButtonStyle(regionType === 'overseas')}
            >
              국외
            </button>
          </div>
        </div>

        <div style={{ marginBottom: '18px' }}>
          <label htmlFor="edit-meal-address" style={labelStyle}>
            주소 * (구글 지도 핀 표시용)
          </label>
          <input
            id="edit-meal-address"
            type="text"
            value={address}
            onChange={(e) => {
              setAddress(e.target.value);
              if (errors.address) {
                setErrors((prev) => ({ ...prev, address: '' }));
              }
            }}
            style={inputStyle}
          />
          {errors.address && <p style={errorTextStyle}>{errors.address}</p>}
        </div>

        <div style={{ marginBottom: '18px' }}>
          <span style={labelStyle}>솔직한 한줄 판정 *</span>
          <div style={{ display: 'flex', gap: '10px' }}>
            {[
              { value: 'again', label: '또 갈 곳' },
              { value: 'soso', label: '무난함' },
              { value: 'pass', label: '패스' },
            ].map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => setVerdict(option.value)}
                style={choiceButtonStyle(verdict === option.value)}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: '22px' }}>
          <label htmlFor="edit-meal-review" style={labelStyle}>
            한줄 식사평 *
          </label>
          <textarea
            id="edit-meal-review"
            rows={3}
            value={oneLineReview}
            onChange={(e) => {
              setOneLineReview(e.target.value);
              if (errors.oneLineReview) {
                setErrors((prev) => ({ ...prev, oneLineReview: '' }));
              }
            }}
            style={{ ...inputStyle, resize: 'vertical', lineHeight: '1.5' }}
          />
          {errors.oneLineReview && (
            <p style={errorTextStyle}>{errors.oneLineReview}</p>
          )}
        </div>

        <ImageUploadField
          id="edit-food-photo"
          label="내돈내산 사진 (선택)"
          helperText="새 파일을 고르면 기존 사진이 바뀌어요."
          previewUrl={foodNewPreview || existingFoodUrl}
          onFileSelect={handleFoodSelect}
          onClear={() => {
            setFoodFile(null);
            setExistingFoodUrl('');
            setPhotoErrors((prev) => ({ ...prev, food: '' }));
          }}
          error={photoErrors.food}
          disabled={submitting}
          fit="cover"
        />

        <ImageUploadField
          id="edit-menu-photo"
          label="메뉴표 사진 (선택)"
          helperText="가격이 잘리거나 안 보이지 않게 전체 비율로 미리 보여줘요."
          previewUrl={menuNewPreview || existingMenuUrl}
          onFileSelect={handleMenuSelect}
          onClear={() => {
            setMenuFile(null);
            setExistingMenuUrl('');
            setPhotoErrors((prev) => ({ ...prev, menu: '' }));
          }}
          error={photoErrors.menu}
          disabled={submitting}
          fit="contain"
        />

        <div style={{ display: 'flex', gap: '10px', marginTop: '24px' }}>
          <button
            type="submit"
            disabled={submitting}
            style={{
              flex: 1,
              backgroundColor: submitting ? '#d9a487' : '#c26a3d',
              color: '#ffffff',
              border: 'none',
              borderRadius: '10px',
              padding: '13px 20px',
              fontSize: '15px',
              fontWeight: '700',
              cursor: submitting ? 'not-allowed' : 'pointer',
            }}
          >
            {submitting
              ? foodFile || menuFile
                ? '사진 올리고 수정 중...'
                : '수정 저장 중...'
              : '수정 내용 저장'}
          </button>
          <Link
            to={`/tables/${id}`}
            style={{
              textDecoration: 'none',
              backgroundColor: '#f5efe6',
              color: '#5a4d43',
              padding: '13px 20px',
              borderRadius: '10px',
              fontSize: '15px',
              fontWeight: '600',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            취소
          </Link>
        </div>
      </form>
    </div>
  );
}