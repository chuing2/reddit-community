# 게시물 작성 & 목록 조회 기능 구현 계획

> 상태: 구현 완료 (2026-04-11)

## Context

카테고리(서브레딧) 시스템 위에 게시물 작성 및 목록 조회 기능을 추가한다.
기존 패턴(JSON 파일 저장, form action, Svelte 5 runes)을 그대로 따른다.

---

## 1. 데이터 구조

### Post 타입 (`src/lib/types.ts`에 추가)

```ts
export interface Post {
  id: string;          // nanoid
  categoryId: string;  // 소속 카테고리 ID
  title: string;       // 게시물 제목
  content: string;     // 게시물 본문
  createdAt: string;   // ISO 날짜
}
```

### 저장 파일: `data/posts.json`

카테고리와 동일하게 배열로 저장. `categoryId`로 필터링하여 조회한다.

---

## 2. 수정/생성한 파일

### 데이터 레이어

| 파일 | 작업 | 역할 |
|------|------|------|
| `src/lib/types.ts` | 수정 | `Post` 인터페이스 추가 |
| `src/lib/server/categories.ts` | 수정 | `getCategoryById(id)` 함수 추가 |
| `src/lib/server/posts.ts` | 신규 | 게시물 서비스 (`getPostsByCategory`, `createPost`) |
| `data/posts.json` | 신규 | 게시물 저장 파일 |

### 라우트

| 파일 | 작업 | 역할 |
|------|------|------|
| `src/routes/+page.svelte` | 수정 | 카테고리 카드를 클릭 가능한 링크로 변경 |
| `src/routes/categories/[categoryId]/+page.server.ts` | 신규 | 카테고리 상세 + 게시물 목록 로드 (없으면 404) |
| `src/routes/categories/[categoryId]/+page.svelte` | 신규 | 게시물 목록 UI |
| `src/routes/categories/[categoryId]/posts/new/+page.server.ts` | 신규 | 게시물 생성 form action (유효성 검사 포함) |
| `src/routes/categories/[categoryId]/posts/new/+page.svelte` | 신규 | 게시물 작성 폼 UI (`use:enhance`) |

---

## 3. 구현 세부 사항

### 3-1. `src/lib/server/categories.ts` — 수정

- `getCategoryById(id)`: ID로 단일 카테고리 조회 (없으면 `undefined` 반환)

### 3-2. `src/lib/server/posts.ts` — 신규

- `getPostsByCategory(categoryId)`: categoryId로 필터링, 최신순 정렬
- `createPost(categoryId, title, content)`: nanoid로 ID 생성, trim 후 저장

### 3-3. 홈 페이지 수정

- 카테고리 카드의 `<div>`를 `<a href="/categories/{category.id}">`로 변경

### 3-4. 카테고리 상세 페이지 (`/categories/[categoryId]`)

- load 함수: `params.categoryId`로 카테고리 + 게시물 목록 로드, 카테고리 없으면 `error(404)`
- UI: 카테고리 이름/설명, 게시물 목록, "글 작성하기" 버튼, 홈으로 돌아가기 링크

### 3-5. 게시물 작성 페이지 (`/categories/[categoryId]/posts/new`)

- load 함수: 카테고리 존재 여부 확인
- form action: 제목/내용 필수 유효성 검사, 성공 시 카테고리 상세로 redirect
- UI: 제목 input, 내용 textarea, 작성/취소 버튼

---

## 4. 사용자 흐름

```
홈(카테고리 목록) → 카테고리 클릭 → 카테고리 상세(게시물 목록) → "글 작성하기" → 폼 제출 → 카테고리 상세로 리다이렉트
```

---

## 5. 향후 확장 포인트

- 게시물 상세 페이지 (`/categories/[categoryId]/posts/[postId]`)
- 게시물 수정/삭제 기능
- 댓글 기능
- 게시물 목록 페이지네이션
