# TABLE OF THE DAY (그 날의 식탁)

좋았던 한 끼도, 아쉬웠던 한 끼도 솔직하게 기록하는 나만의 식사 다이어리 SPA입니다.Single Page Application

## 주요 기능
- 국내 / 국외 식사 기록 등록, 목록 조회, 상세 조회, 수정, 삭제 (CRUD)
- `[전체 | 국내 | 국외]` 필터링 및 솔직 판정(`또 갈 곳` / `무난함` / `패스`)
- 내돈내산 음식 사진 및 메뉴표 사진 업로드 (미리보기 + 파일 타입/용량 검증)
- 상세 페이지 내 주소 기반 구글 지도 임베드 및 핀 보기 / 길찾기 연결
- 공통 상태 UI(`Loading`, `ErrorState`, `EmptyState`) 및 폼 유효성 검증

## 기술 스택
- React (Vite)
- React Router (`react-router`)
- Supabase (`@supabase/supabase-js`, Database & Storage)
- Google Maps (Embed & Maps URLs)
- Vercel (배포)

## 로컬 실행 방법

1. 저장소 클론 및 폴더 이동
   ```bash
   git clone [https://github.com/seouloc-art/table-of-the-day.git](https://github.com/seouloc-art/table-of-the-day.git)
   cd table-of-the-day
   ```

2. 패키지 설치
   ```bash
   npm install
   ```

3. 환경변수 설정 (`.env.local`)
   ```env
   VITE_SUPABASE_URL=Supabase_Project_URL
   VITE_SUPABASE_PUBLISHABLE_KEY=Supabase_Publishable_Key
   ```

4. 개발 서버 실행
   ```bash
   npm run dev
   ```

## 배포 주소
- Live URL: [https://table-of-the-day.vercel.app/](https://table-of-the-day.vercel.app/)