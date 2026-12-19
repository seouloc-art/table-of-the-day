import { supabase } from './supabase';

const BUCKET_NAME = 'meal-photos';
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

export async function uploadPhoto(file, folder = 'food') {
  if (!file.type.startsWith('image/')) {
    throw new Error('이미지 파일(JPG, PNG, WebP, GIF)만 올릴 수 있어요.');
  }

  if (file.size > MAX_FILE_SIZE) {
    throw new Error('사진 크기는 5MB 이하만 올릴 수 있어요.');
  }

  const rawExt = file.name.includes('.') ? file.name.split('.').pop() : 'jpg';
  const safeExt = rawExt.toLowerCase().replace(/[^a-z0-9]/g, '') || 'jpg';
  const randomId = Math.random().toString(36).slice(2, 8);
  const filePath = `${folder}/${Date.now()}-${randomId}.${safeExt}`;

  const { error: uploadError } = await supabase.storage
    .from(BUCKET_NAME)
    .upload(filePath, file, {
      contentType: file.type,
      cacheControl: '3600',
      upsert: false,
    });

  if (uploadError) {
    console.error('사진 업로드 오류:', uploadError.message);
    throw new Error('사진을 올리지 못했어요. 잠시 후 다시 시도해 주세요.');
  }

  const { data } = supabase.storage.from(BUCKET_NAME).getPublicUrl(filePath);
  return data.publicUrl;
}