# Claude Next.js 스타터킷

웹 개발을 빠르게 시작할 수 있도록 기술 스택과 기본 구조를 미리 구성한 프로젝트입니다.

## 기술 스택

- **Next.js 16** (App Router, `src/` 디렉터리)
- **React 19**
- **TypeScript** (strict)
- **Tailwind CSS v4** (`tailwind.config` 파일 없이 `globals.css`에서 설정, PostCSS 플러그인 `@tailwindcss/postcss` 사용)
- **shadcn/ui** (`base-nova` 스타일, `@base-ui/react` 기반)
- **lucide-react** (아이콘)
- **next-themes** (다크 모드)

## 시작하기

```bash
npm install
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인합니다.

## 폴더 구조

```text
src/
├── app/                  # App Router 라우트 (layout.tsx, page.tsx, globals.css)
├── components/
│   ├── layout/           # 공통 레이아웃 (site-header.tsx, site-footer.tsx)
│   ├── ui/               # shadcn/ui 컴포넌트
│   ├── theme-provider.tsx
│   └── theme-toggle.tsx
├── config/
│   └── site.ts           # 사이트 이름, 설명, 내비게이션 항목
└── lib/
    └── utils.ts          # cn() 헬퍼
```

## 자주 쓰는 명령어

| 명령어 | 설명 |
| --- | --- |
| `npm run dev` | 개발 서버 실행 |
| `npm run build` | 프로덕션 빌드 |
| `npm run start` | 빌드 결과 실행 |
| `npm run lint` | ESLint 검사 (Next 16부터 `next build`는 lint를 실행하지 않습니다) |

## shadcn/ui 컴포넌트 추가

```bash
npx shadcn@latest add <component-name>
```

추가된 컴포넌트는 `src/components/ui/`에 복사되며, 다음처럼 import합니다.

```tsx
import { Button } from "@/components/ui/button";
```

이 프로젝트의 `components.json`에는 `base-nova` 스타일이 설정되어 있습니다. 이 스타일은 Radix가 아니라 `@base-ui/react`를 쓰므로, 자식 요소를 다른 컴포넌트로 바꿀 때 `asChild` 대신 `render` prop을 사용합니다.

```tsx
<Button render={<Link href="/about" />}>소개</Button>
```

## 테마

- `layout.tsx`의 `ThemeProvider`가 시스템 설정을 따르며, 헤더의 버튼으로 라이트/다크를 전환합니다.
- 색상 변수는 `src/app/globals.css`의 `:root`와 `.dark`에서 관리합니다.

## 참고 자료

- [Next.js 문서](https://nextjs.org/docs)
- [Tailwind CSS v4 설치 가이드 (Next.js)](https://tailwindcss.com/docs/installation/framework-guides/nextjs)
- [shadcn/ui 설치 가이드 (Next.js)](https://ui.shadcn.com/docs/installation/next)
