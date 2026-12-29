import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "联系我",
  description:
    "联系刘东生 — 电话与微信同号 173 2014 6472，个人简历主页 jianli.liutongxue.com.cn，AI 项目作品集 ai.liutongxue.com.cn。",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "联系我 | 刘东生 · Liutongxue",
    description:
      "欢迎就互联网运营、AI 业务落地或 AI 原生产品方向交流，电话与微信同号：173 2014 6472。",
    url: "/contact",
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
