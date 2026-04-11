# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 프로젝트 개요

레딧 스타일 익명 커뮤니티 웹앱 (동영상 강의 학습용)

- 인증 없음. 완전 익명
- DB 없이 서버 로컬 JSON 파일로 데이터 저장
- 카테고리 기반으로 글 분류
- 글 CRUD (작성, 읽기, 수정, 삭제)

## 기술 스택

- **프레임워크**: SvelteKit 2 + Svelte 5 (Runes 모드)
- **언어**: TypeScript (strict)
- **스타일**: Tailwind CSS 4 (Vite 플러그인 방식, CSS 파일 import 없이 사용)
- **패키지 매니저**: Bun

## 아키텍처

SvelteKit의 파일 기반 라우팅을 사용한다.

 - `src/routes/` — 페이지 및 레이아웃. `+page.svelte`, `+layout.svelte`, `+page.server.ts`, `+page.ts` 컨벤션을 따름
- `src/lib/` — 재사용 컴포넌트, 유틸리티, 스토어. `$lib` 경로 별칭으로 접근
- `src/app.d.ts` — `App` 네임스페이스 전역 타입 (App.Locals, App.PageData 등)

## 코딩 규칙

- `any` 타입 사용 금지
- 컴포넌트 파일명: PascalCase
- 변수/함수명: camelCase
