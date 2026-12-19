import Link from "next/link";
import { Code2, Layers, Palette, Rocket, Smartphone, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

// 기능 소개 카드 데이터
const features = [
  {
    icon: Zap,
    title: "빠른 시작",
    description: "Next.js App Router 기반으로 바로 개발을 시작할 수 있습니다.",
  },
  {
    icon: Code2,
    title: "TypeScript",
    description: "strict 모드의 TypeScript로 타입 안정성을 확보합니다.",
  },
  {
    icon: Palette,
    title: "Tailwind CSS v4",
    description: "설정 파일 없이 CSS에서 바로 테마를 정의합니다.",
  },
  {
    icon: Layers,
    title: "shadcn/ui",
    description: "복사해서 쓰는 컴포넌트로 필요한 UI만 골라 씁니다.",
  },
  {
    icon: Smartphone,
    title: "반응형 레이아웃",
    description: "모바일에서는 Sheet 메뉴로 전환되는 헤더를 제공합니다.",
  },
  {
    icon: Rocket,
    title: "다크 모드",
    description: "next-themes로 라이트·다크 테마를 전환합니다.",
  },
];

// 스타터킷 랜딩 페이지
export default function HomePage() {
  return (
    <div className="flex flex-1 flex-col">
      <section className="mx-auto flex w-full max-w-5xl flex-col items-center gap-6 px-4 py-24 text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          웹 개발을 빠르게 시작하는 스타터킷
        </h1>
        <p className="max-w-2xl text-lg text-muted-foreground">
          Next.js, TypeScript, Tailwind CSS, shadcn/ui, lucide-react가 미리 설정되어 있습니다.
          app/page.tsx부터 수정해 바로 개발을 시작하세요.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button size="lg" render={<Link href="#getting-started" />}>
            시작하기
          </Button>
          <Button variant="outline" size="lg" render={<Link href="#features" />}>
            기능 보기
          </Button>
        </div>
      </section>

      <section id="features" className="mx-auto w-full max-w-5xl px-4 pb-16">
        <h2 className="mb-8 text-center text-2xl font-semibold">포함된 기능</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.title}>
              <CardHeader>
                <feature.icon className="mb-2 size-6" />
                <CardTitle>{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      <section id="getting-started" className="mx-auto w-full max-w-5xl px-4 pb-24">
        <h2 className="mb-4 text-center text-2xl font-semibold">시작하기</h2>
        <pre className="overflow-x-auto rounded-lg border bg-muted p-4 font-mono text-sm">
          {`npm install\nnpm run dev`}
        </pre>
      </section>
    </div>
  );
}
