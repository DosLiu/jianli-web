import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "在线简历与打印版",
  description:
    "刘东生（Liutongxue）标准在线简历与 PDF 打印版 — 5年互联网运营经验、AI 工作流与业务落地能力、完整 5 段工作经历与东北大学计算机本科学历。",
  alternates: {
    canonical: "/resume",
  },
  openGraph: {
    title: "在线简历与打印版 | 刘东生 · Liutongxue",
    description: "刘东生完整标准简历，支持在线查看与一键打印存为 PDF。",
    url: "/resume",
  },
};

export default function ResumeLayout({ children }: { children: React.ReactNode }) {
  return children;
}
