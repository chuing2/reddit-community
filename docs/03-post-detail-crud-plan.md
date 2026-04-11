# 게시물 상세 페이지 — 조회, 수정, 삭제 기능 구현 계획

> 상태: 구현 완료 (2026-04-11)

## Context

카테고리 내 게시물 목록에서 개별 게시물을 클릭하면 상세 페이지로 이동하여 내용을 확인하고, 인라인 수정 및 삭제가 가능하도록 한다. 삭제 시에는 브라우저 confirm 대화상자로 실수 방지.

---

## 1. 수정/생성한 파일

### 서비스 레이어

| 파일 | 작업 | 역할 |
|------|------|------|
| `src/lib/server/posts.ts` | 수정 | `getPostById`, `updatePost`, `deletePost` 함수 추가 |

### 라우트

| 파일 | 작업 | 역할 |
|------|------|------|
| `src/routes/categories/[categoryId]/+page.svelte` | 수정 | 게시물 카드를 상세 페이지 링크로 변경, 미리보기 2줄 제한(`line-clamp-2`) |
| `src/routes/categories/[categoryId]/posts/[postId]/+page.server.ts` | 신규 | load(카테고리+게시물 조회, 404 처리) + `update`/`delete` form actions |
| `src/routes/categories/[categoryId]/posts/[postId]/+page.svelte` | 신규 | 상세 보기 / 인라인 수정 폼 / 삭제(confirm 포함) |

---

## 2. 구현 세부 사항

### 2-1. `src/lib/server/posts.ts` — 추가 함수

- `getPostById(id)`: ID로 게시물 조회 (없으면 `undefined`)
- `updatePost(id, title, content)`: 제목/내용 수정 후 저장
- `deletePost(id)`: 게시물 필터링하여 제거 후 저장

### 2-2. 게시물 상세 페이지

- **조회**: 카테고리 + 게시물 로드, 둘 중 하나라도 없으면 `error(404)`
- **수정**: `isEditing` 상태로 인라인 폼 전환, `?/update` form action으로 제출
- **삭제**: `?/delete` form action, `use:enhance`에서 `confirm('정말 삭제하시겠습니까?')` 확인 후 진행

### 2-3. 게시물 목록 → 상세 링크

- `<div>` → `<a href="/categories/{id}/posts/{post.id}">`로 변경
- `line-clamp-2`로 본문 미리보기 2줄 제한

---

## 3. 사용자 흐름

```
게시물 목록 → 게시물 클릭 → 상세 보기
  → [수정] 클릭 → 인라인 폼 전환 → 저장/취소
  → [삭제] 클릭 → confirm 대화상자 → 확인 시 삭제 → 카테고리 목록으로 리다이렉트
```

---

## 4. 향후 확장 포인트

- 댓글 기능
- 게시물 목록 페이지네이션
- 카테고리 수정/삭제
