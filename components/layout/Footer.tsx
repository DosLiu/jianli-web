"use client";

import { usePathname } from "next/navigation";

export function Footer() {
  const pathname = usePathname();
  if (pathname === "/") return null;

  return (
    <footer
      className="border-t border-border py-8 no-print"
      style={{ paddingInline: "5.2vw" }}
    >
      <div className="mx-auto w-full max-w-[1520px]">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} 刘东生 (Liutongxue). 保留所有权利。</p>
          <a
            href="https://ai.liutongxue.com.cn"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors"
          >
            AI 项目作品集 · ai.liutongxue.com.cn ↗
          </a>
        </div>
      </div>
    </footer>
  );
}
