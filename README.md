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

## 배포 환경 접속 및 CRUD 실행 검증 기록 (마크다운 증빙)

> 참고: `docs/screenshots/*.png` 이미지 파일은 사람(동료평가자)이 GitHub에서 직접 확인할 수 있도록 첨부되어 있으며, 아래 표와 로그는 실제 배포 URL(`https://table-of-the-day.vercel.app/`)에서 확인한 동작 결과를 텍스트(Markdown)로 정리한 검증 기록입니다.

### 1) 배포 URL 응답 확인 로그 (`curl.exe -I`)
```
PS C:\Users\seouloc8923\Desktop\table-of-the-day> curl.exe -I "https://table-of-the-day.vercel.app/"
>> curl.exe -I "https://table-of-the-day.vercel.app/tables"
>> curl.exe -I "https://table-of-the-day.vercel.app/400"
HTTP/1.1 200 OK
Accept-Ranges: bytes
Access-Control-Allow-Origin: *
Age: 0
Cache-Control: public, max-age=0, must-revalidate
Content-Disposition: inline
Content-Length: 466
Content-Type: text/html; charset=utf-8
Date: Sat, 19 Dec 2026 11:39:56 GMT
Etag: "06c8ac109a5933e488e135227d0a619f"
Last-Modified: Sat, 19 Dec 2026 11:39:56 GMT
Server: Vercel
Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
X-Vercel-Cache: MISS
X-Vercel-Id: icn1::wxfd2-1797680395602-95a91c15c359

HTTP/1.1 200 OK
Accept-Ranges: bytes
Access-Control-Allow-Origin: *
Age: 0
Cache-Control: public, max-age=0, must-revalidate
Content-Disposition: inline; filename="index.html"
Content-Length: 466
Content-Type: text/html; charset=utf-8
Date: Sat, 19 Dec 2026 11:39:56 GMT
Etag: "06c8ac109a5933e488e135227d0a619f"
Last-Modified: Sat, 19 Dec 2026 11:39:56 GMT
Server: Vercel
Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
X-Vercel-Cache: MISS
X-Vercel-Id: icn1::qfr5v-1797680396101-c3701e6b2207

HTTP/1.1 200 OK
Accept-Ranges: bytes
Access-Control-Allow-Origin: *
Age: 0
Cache-Control: public, max-age=0, must-revalidate
Content-Disposition: inline; filename="index.html"
Content-Length: 466
Content-Type: text/html; charset=utf-8
Date: Sat, 19 Dec 2026 11:39:56 GMT
Etag: "06c8ac109a5933e488e135227d0a619f"
Last-Modified: Sat, 19 Dec 2026 11:39:56 GMT
Server: Vercel
Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
X-Vercel-Cache: HIT
X-Vercel-Id: icn1::th8jw-1797680396413-258baf416187
```

### 2) 경로별·CRUD 동작 검증 결과

| 검증 항목 | 테스트 경로 / 동작 | 확인 결과 및 화면 증빙 |
| :--- | :--- | :--- |
| 홈 화면 진입 | `/` | 서비스 소개, `식탁 목록 보기` · `새 식탁 기록하기` 버튼 정상 렌더링 (`01-home.png`) |
| 목록 조회 · 필터 (Read) | `/tables` → `전체` / `국내` / `국외` 탭 전환 | 저장된 기록(`월미당 신마산점`, `국내`, `무난함`, `경남 창원시 마산합포구 월영동 4길 1 1층`) 카드 표시 및 필터 전환 정상 (`02-list.png`) |
| 상세 조회 (Read) | `/tables/:id` | `2026. 12. 19. 기록`, 음식 사진, 메뉴표, Google 지도 핀, `구글 지도에서 핀 보기` · `길찾기 열기` 정상 표시 (`03-detail.png`) |
| 필수값 검증 + 등록 (Create) | `/tables/new` | 가게 이름 빈 값 제출 시 `'가게 이름을 입력해 주세요.'` 오류 표시 및 제출 중 `disabled={submitting}`(`저장 중...`) 비활성화 확인. 정상 등록 시 `/tables` 이동 및 하단 초록색 토스트 `'새 식탁이 기록되었어요!'` 3초 표시 (`04-crud-toast.png`) |
| 수정 (Update) | `/tables/:id/edit` | 기존 값 불러오기 후 수정 저장 시 `/tables/:id` 이동 및 토스트 `'식탁 기록이 수정되었어요!'` 표시, 변경 내용 반영 확인 (`04-crud-toast.png`) |
| 삭제 (Delete) | `/tables/:id` → `삭제하기` | 테스트 데이터 삭제 후 `/tables` 이동, 토스트 `'식탁 기록이 삭제되었어요.'` 표시 및 목록에서 제거 확인 |
| 404 예외 처리 | `/400` (미정의 경로) | Vercel SPA `rewrites`로 `index.html` 서빙 후 React Router `*` 경로에서 `NotFoundPage` 안내 화면 렌더링 (`05-not-found.png`) |

---

## 평가 항목 보완 요약

- **상태별 UI 메시지 규칙 (#3):** 로딩은 `'...불러오는 중...'` 진행 문구(`Loading`), 오류는 실패 안내와 `onRetry={refetch}` 재시도 버튼(`ErrorState`), 빈 데이터는 `'찾으시는 식탁 기록이 없어요.'` 및 목록 복귀 이동 버튼(`EmptyState`)으로 통일했습니다.
- **컴포넌트별 단일 책임 (#8):**
  - `Loading` / `ErrorState` / `EmptyState` : 비동기 3대 상태 화면 공통 출력
  - `FilterTabs` : `전체 / 국내 / 국외` 필터 버튼 렌더링 및 선택 이벤트 전달
  - `MealList` : 필터링된 배열을 순회해 카드 목록 배치
  - `MealCard` : 단일 식탁 요약 카드 출력 (`React.memo` 적용)
  - `Badge` : 지역(`국내`/`국외`)·평가(`무난함` 등) 상태 배지 공통 표시
- **`props` / `state` 데이터 흐름 예시 (#11):** 사용자가 `FilterTabs`에서 `국내`를 클릭하면 `onChange('domestic')` 콜백(`props`)이 호출되어 `MealListPage`의 `filter` `state`가 바뀌고, `useMemo`가 필터링된 배열을 다시 계산해 `MealList` → `MealCard`에 `meal` `props`로 내려줍니다.
- **페이지 전환 · `useEffect` cleanup 사례 (#12, #15):** `/tables`에서 `MealCard`를 클릭하면 `/tables/:id`로 전환되고 `useParams()`가 새 `id`를 읽어 `useMealDetail(id)`의 `useEffect`가 단건 조회를 재실행합니다. 또한 `ToastContext`의 `useEffect` cleanup 함수는 언마운트 시 남아 있는 `setTimeout`을 `clearTimeout`으로 정리하고, 새 토스트가 연속 호출될 때도 이전 타이머를 먼저 해제해 메모리 누수와 조기 닫힘을 막습니다.
- **Supabase vs Firebase 선택 비교 (#16):**
  | 비교 기준 | Supabase (선택) | Firebase (대안) |
  | :--- | :--- | :--- |
  | DB 구조 | PostgreSQL 관계형 테이블(SQL) — 식탁 필드 구조와 추후 확장·정렬·필터에 유리 | NoSQL 문서형(Firestore) — 유연한 스키마지만 관계형 조회 설계는 별도 고려 필요 |
  | 연동·무료 체험 | `@supabase/supabase-js`로 DB·Storage를 한 번에 연동, 무료 티어로 소규모 개인 서비스에 적합 | SDK 통합이 편리하나 과금·쿼리 패턴을 초기에 신중히 설계해야 함 |
  | 단점 / 주의점 | 환경변수·RLS(접근 정책) 설정을 정확히 맞춰야 하며, 일정 기간 미사용 시 프로젝트 일시 중지 가능 | 복잡한 조인·조건 필터링이 늘어날수록 데이터 중복 관리가 필요 |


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