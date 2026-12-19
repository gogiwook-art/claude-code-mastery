// 사이트 공통 설정: 이름, 설명, 내비게이션 항목을 한곳에서 관리한다
export const siteConfig = {
  name: "Claude Next.js 스타터킷",
  description: "Next.js, TypeScript, Tailwind CSS, shadcn/ui로 빠르게 시작하는 웹 개발 스타터킷",
  nav: [
    { title: "홈", href: "/" },
    { title: "기능", href: "/#features" },
    { title: "시작하기", href: "/#getting-started" },
  ],
} as const;

export type NavItem = (typeof siteConfig.nav)[number];
