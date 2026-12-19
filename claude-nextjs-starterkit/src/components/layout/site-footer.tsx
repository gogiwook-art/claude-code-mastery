import { siteConfig } from "@/config/site";

// 하단 푸터: 사이트 이름과 저작권 문구를 보여 준다
export function SiteFooter() {
  return (
    <footer className="mt-auto border-t">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-center px-4 text-sm text-muted-foreground">
        © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
      </div>
    </footer>
  );
}
