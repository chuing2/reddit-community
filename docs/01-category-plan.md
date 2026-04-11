# 카테고리 목록 조회 & 생성 기능 구현 계획

> 상태: 구현 완료 (2026-04-11)

## Context

레딧 스타일 익명 커뮤니티의 첫 번째 기능으로, 서브레딧에 해당하는 **카테고리** 시스템을 구축한다.
DB 없이 서버 로컬 JSON 파일로 데이터를 저장하며, 인증 없이 완전 익명으로 동작한다.

---

## 1. 데이터 구조

### 카테고리 타입 (`src/lib/types.ts`)

```ts
export interface Category {
  id: string;          // nanoid로 생성
  name: string;        // 카테고리 이름 (예: "자유게시판")
  description: string; // 카테고리 설명
  createdAt: string;   // ISO 날짜 문자열
}
```

### JSON 저장 파일 (`data/categories.json`)

```json
[
  {
    "id": "abc123",
    "name": "자유게시판",
    "description": "자유롭게 이야기하는 공간",
    "createdAt": "2026-04-11T00:00:00.000Z"
  }
]
```

프로젝트 루트의 `data/` 디렉토리에 JSON 파일로 보관한다.

---

## 2. 파일 구조

### 데이터 & 유틸리티 레이어

| 파일 | 역할 |
|------|------|
| `src/lib/types.ts` | `Category` 타입 정의 |
| `src/lib/server/data.ts` | JSON 파일 읽기/쓰기 범용 유틸리티 |
| `src/lib/server/categories.ts` | 카테고리 CRUD 함수 (`getCategories`, `createCategory`, `categoryExists`) |
| `data/categories.json` | 카테고리 저장 파일 (초기값: 빈 배열) |

> `src/lib/server/`는 SvelteKit에서 서버 전용 모듈로 취급되어 클라이언트 번들에 포함되지 않는다.

### 라우트

| 파일 | 역할 |
|------|------|
| `src/routes/+layout.svelte` | 전체 레이아웃 (네비게이션 바, 컨테이너) |
| `src/routes/+page.server.ts` | 홈 페이지 서버 로드 — 카테고리 목록 조회 |
| `src/routes/+page.svelte` | 카테고리 카드 목록 UI |
| `src/routes/categories/new/+page.server.ts` | 카테고리 생성 form action |
| `src/routes/categories/new/+page.svelte` | 카테고리 생성 폼 UI |

### 의존성

| 패키지 | 역할 |
|--------|------|
| `nanoid` | 고유 ID 생성 |

---

## 3. 구현 세부 사항

### 3-1. `src/lib/server/data.ts` — JSON 파일 유틸리티

- `readJsonFile<T>(filename)`: `data/` 디렉토리에서 JSON 읽기, 파일 없으면 빈 배열 반환
- `writeJsonFile<T>(filename, data)`: JSON 파일 쓰기 (디렉토리 없으면 자동 생성)
- `path.resolve`로 프로젝트 루트 기준 `data/` 경로 계산

### 3-2. `src/lib/server/categories.ts` — 카테고리 서비스

- `getCategories()`: 전체 카테고리 목록 반환 (최신순 정렬)
- `createCategory(name, description)`: 새 카테고리 생성 후 저장, 생성된 카테고리 반환
- `categoryExists(name)`: 이름 중복 체크 (대소문자 무시)

### 3-3. 홈 페이지 (`/`)

- `+page.server.ts`의 `load` 함수에서 카테고리 목록 로드
- `+page.svelte`에서 카테고리 카드 리스트 렌더링
- 각 카테고리: 이름, 설명, 생성일 표시
- "카테고리 만들기" 버튼 → `/categories/new`로 이동
- 카테고리가 없을 때 빈 상태 안내 메시지 표시

### 3-4. 카테고리 생성 페이지 (`/categories/new`)

- `+page.svelte`: 이름, 설명 입력 폼 (`use:enhance`로 프로그레시브 향상)
- `+page.server.ts`: form action으로 서버에서 유효성 검사 + 생성
  - 유효성: 이름 필수, 설명 필수, 중복 이름 체크
  - 성공 시 `redirect(303, '/')`로 홈으로 이동
  - 실패 시 `fail(400, { error, name, description })`로 에러 반환

### 3-5. 레이아웃

- 상단 네비게이션 바: 사이트 이름("커뮤니티") + 홈 링크
- `<main>` 컨테이너로 페이지 콘텐츠 래핑 (max-w-4xl)
- Tailwind CSS로 스타일링 (오렌지 테마)

---

## 4. 향후 확장 포인트

- 카테고리 상세 페이지 (`/categories/[id]`) → 해당 카테고리의 게시글 목록
- 게시글 CRUD 기능 추가 시 `src/lib/types.ts`에 `Post` 타입 추가
- `src/lib/server/posts.ts` 서비스 레이어 추가
- `data/posts.json` 저장 파일 추가
