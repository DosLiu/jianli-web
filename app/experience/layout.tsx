import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "工作经历 · 刘东生",
  description: "刘东生 2016–2025 五段完整工作经历：抖音代运营、AI 混剪矩阵、外卖运营主管、腾讯驻场内容审核与安全策略、SEO 获客。",
};

export default function ExperienceLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
