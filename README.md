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

## 배포 화면 및 CRUD 동작 캡처

| 홈 화면 (`/`) | 식탁 목록 · 필터 (`/tables`) |
| :---: | :---: |
| ![홈 화면](docs/screenshots/01-home.png) | ![식탁 목록 화면](docs/screenshots/02-list.png) |

| 식탁 상세 (사진 · 메뉴표 · 지도) | 등록/수정 결과 (토스트 알림) |
| :---: | :---: |
| ![식탁 상세 화면](docs/screenshots/03-detail.png) | ![CRUD 결과 및 토스트 알림](docs/screenshots/04-crud-toast.png) |

| 없는 경로 404 처리 (`/400`) |
| :---: |
| ![404 페이지](docs/screenshots/05-not-found.png) |

---

## 라우트 구성 및 CRUD 연결

| 경로 | 페이지 컴포넌트 | CRUD / 역할 |
| :--- | :--- | :--- |
| `/` | `HomePage.jsx` | 서비스 소개 및 목록·기록하기 진입 |
| `/tables` | `MealListPage.jsx` | **목록 조회(Read)**, 국내/국외 필터 탭 |
| `/tables/new` | `MealNewPage.jsx` | **식탁 등록(Create)**, 폼 유효성 검증 |
| `/tables/:id` | `MealDetailPage.jsx` | **상세 조회(Read)**, 사진·메뉴표·지도 확인, **삭제(Delete)** |
| `/tables/:id/edit` | `MealEditPage.jsx` | **식탁 수정(Update)**, 기존 데이터 조회 후 수정 |
| `*` | `NotFoundPage.jsx` | 정의되지 않은 경로 접근 시 404 안내 (Vercel SPA `rewrites` 연동) |

---

## 폴더 구조 및 컴포넌트 분리 기준

- `src/pages/` : 라우트 단위의 화면 컨테이너 (`HomePage`, `MealListPage`, `MealDetailPage`, `MealNewPage`, `MealEditPage`, `NotFoundPage`)
- `src/components/` : 여러 페이지에서 반복되는 UI와 단일 책임을 가진 재사용 컴포넌트 (`Loading`, `ErrorState`, `EmptyState`, `FilterTabs`, `MealList`, `MealCard`, `Badge` 등)
- `src/hooks/` : Supabase 조회 로직과 비동기 상태(`loading`, `error`, `refetch`)를 페이지에서 분리한 커스텀 훅 (`useMeals`, `useMealDetail`)
- `src/context/` : 페이지 이동 중에도 유지돼야 하는 전역 상태 (`ToastContext`)
- `src/lib/` : Supabase 클라이언트 초기화 설정

**컴포넌트 분리 기준:** 두 개 이상의 화면에서 반복되거나(상태 안내 UI, 배지 등), 목록·카드·필터처럼 데이터/역할 단위가 뚜렷해 단독으로 재사용·최적화(`React.memo`)할 수 있는 UI를 `components/`로 분리했습니다.

---

## 공통 상태 UI 및 화면 매핑

| 상태 | 조건 | 사용 컴포넌트 | 적용 화면 예시 |
| :--- | :--- | :--- | :--- |
| 로딩 중 | `loading === true` | `Loading` | `MealListPage`, `MealDetailPage`, `MealEditPage` |
| 오류 발생 | `error` 값 존재 | `ErrorState` (`onRetry={refetch}`) | `MealListPage`, `MealDetailPage` |
| 데이터 없음 | `meals.length === 0` / `!meal` | `EmptyState` | `MealListPage`(필터 결과 없음), `MealDetailPage`(존재하지 않는 ID) |
| 정상 표시 | 로딩·오류 없음 + 데이터 존재 | `MealList`, 상세 본문 | `MealListPage`, `MealDetailPage` |

---

## 폼 유효성 검증 및 제출 상태 규칙

- 저장 대상 필드: `name`, `region_type`, `address`, `verdict`, `one_line_review`, `food_photo_url`, `menu_photo_url`
- **`errors` 상태:** 제출 시 필수 입력값 누락이나 형식 오류를 항목별 객체로 모아 입력칸 근처에 안내 메시지를 표시합니다.
- **`submitting` 상태:** Supabase 요청이 진행되는 동안 `true`로 전환해 중복 제출을 막고, `try / catch / finally` 블록의 `finally`에서 항상 `false`로 되돌립니다.
- 저장·수정 실패 시 `setSubmitError(...)`로 화면 내 오류 문구를 표시하고, `showToast(..., 'error')`로 사용자에게 즉시 알립니다.

---

## 커스텀 훅 분리 이유 (`useMeals`, `useMealDetail`)

1. **관심사 분리:** 페이지 컴포넌트는 화면 렌더링과 사용자 이벤트 처리에 집중하고, Supabase 호출과 `loading` / `error` / `refetch` 상태 관리는 `src/hooks/`로 분리해 가독성과 유지보수성을 높였습니다.
2. **목록·상세 책임 분리:**
   - `useMeals`: 전체 식탁 목록을 한 번에 가져와 `MealListPage`에서 필터링·목록 렌더링에 사용합니다.
   - `useMealDetail(id)`: 특정 `id` 단건 데이터만 조회하며, `MealDetailPage`(상세·삭제)와 `MealEditPage`(수정 초기값 로드)에서 **중복 코드 없이 재사용**합니다.
3. **함수 참조 안정화:** `useMealDetail` 내부의 `fetchMealDetail`을 `useCallback`으로 메모이제이션해 불필요한 재생성을 줄였습니다.

---

## `props`와 `state` 구분 및 데이터 흐름

| 구분 | 역할 | 프로젝트 내 실제 위치 |
| :--- | :--- | :--- |
| **`state` (내부 상태)** | 사용자 입력·비동기 응답 등 시간이 지나며 변하는 값. 변경 시 해당 컴포넌트가 리렌더링됨 | `useMeals`·`useMealDetail`(`meals`/`meal`, `loading`, `error`), `MealListPage`(`filter`), `MealNewPage`·`MealEditPage`(`errors`, `submitting`, 입력값), `ToastContext`(`toast`) |
| **`props` (전달값)** | 부모가 자식에게 읽기 전용으로 내려주는 데이터·콜백 함수 | `MealList` → `MealCard`(`meal`), `ErrorState`(`message`, `onRetry`), `EmptyState`(`message`, `actionLabel`, `actionTo`), `Loading`(`message`), `FilterTabs`(필터 옵션·현재 값·변경 핸들러) |

- **단방향 흐름:** 데이터는 훅의 `state`에서 페이지로 들어와, 필요한 값과 이벤트 핸들러만 하위 컴포넌트에 `props`로 전달됩니다.
- **전역 상태 예외:** 등록·수정·삭제 후 페이지가 이동(`navigate`)해도 알림이 끊기지 않도록 `toast` 상태만 `ToastContext`로 앱 최상단(`main.jsx`)에서 관리하고 `useToast()`로 호출합니다.

---

## `useEffect` 실행 시점 및 의존성 배열

- **목록 조회 (`useMeals`):** 마운트 시 최초 목록을 불러오도록 의존성 배열을 `[]`(또는 메모이제이션된 조회 함수)로 설정해 불필요한 반복 호출을 방지합니다.
- **상세 조회 (`useMealDetail(id)`):** URL 파라미터 `id`가 바뀔 때마다 해당 단건 데이터를 다시 불러오도록 `id`(또는 `id`를 의존하는 `fetchMealDetail`)를 의존성 배열에 지정합니다.
- **타이머 정리 (`ToastContext`):** 의존성 배열을 `[]`로 두고 cleanup 함수를 반환해, 컴포넌트 언마운트 시 남아 있는 `setTimeout` 타이머를 `clearTimeout`으로 해제합니다.

---

## 라우팅 → 렌더링 전체 흐름

```text
1. BrowserRouter & Routes (src/App.jsx)
   └─ URL 경로 매칭 (예: /tables, /tables/:id, *)
2. Page 컴포넌트 마운트 (예: MealListPage, MealDetailPage)
   └─ useParams()로 id 추출 / 커스텀 훅(useMeals, useMealDetail) 호출
3. 비동기 상태 전환 (loading -> data 또는 error)
   └─ useEffect가 Supabase 요청 실행 후 state 갱신
4. 조건부 렌더링 및 하위 컴포넌트 전달
   └─ loading → Loading / error → ErrorState / 데이터 없음 → EmptyState / 성공 → MealList·MealCard·상세 UI
5. 사용자 액션 (필터, 등록, 수정, 삭제)
   └─ useMemo 재계산 또는 Supabase CRUD 후 ToastContext 알림 표시 → navigate() 이동
```

---

## Supabase 선택 이유 및 트러블슈팅 사례

- **선택 이유:** 별도 백엔드 서버를 직접 구축·배포하지 않고도 `@supabase/supabase-js` SDK로 PostgreSQL 데이터베이스(CRUD)와 이미지 Storage를 바로 연동할 수 있어, React 프론트엔드와 배포 환경(Vercel) 구축에 집중하기 위해 선택했습니다.
- **개발·연동 과정에서 겪은 문제와 해결:**
  1. **환경변수 보안 관리:** `.env.local`에 `VITE_SUPABASE_URL`과 `VITE_SUPABASE_PUBLISHABLE_KEY`를 분리하고 `.gitignore`에 `.env`, `.env.*`, `!.env.example`을 명시해 키 유출을 방지했습니다. (배포 환경인 Vercel에도 동일 환경변수를 등록했습니다.)
  2. **React 훅 호출 위치 오류 (`Invalid hook call`):** `MealEditPage.jsx`에 `useToast()`를 컴포넌트 함수 바깥에 선언해 앱 전체가 빈 화면이 되는 런타임 오류를 겪었고, 함수 본문 최상단으로 이동해 해결했습니다.
  3. **리팩터링 시 `import` 누락 (`ReferenceError`):** `MealListPage.jsx`에 `useMemo`를 적용하면서 `useState`와 `useMeals`의 `import`가 빠져 목록 페이지가 멈추는 문제를 브라우저 DevTools Console 로그로 원인 파악 후 복구했습니다.
  4. **SPA 새로고침 404 방지:** 배포 환경에서 `/tables/...` 같은 하위 경로에 직접 접근하거나 새로고침할 때 서버 404가 나지 않도록 `vercel.json`에 `rewrites` 규칙을 설정했습니다.

---

## 보너스 과제 적용 내역

- **성능 최적화:** `MealListPage.jsx` 필터링 계산에 `useMemo`, `MealCard.jsx`에 `React.memo`, `useMealDetail.js` 조회 함수에 `useCallback` 적용
- **전역 상태 관리:** `ToastContext`(`ToastProvider`, `useToast`)로 등록·수정·삭제 성공/실패 알림을 전역에서 표시