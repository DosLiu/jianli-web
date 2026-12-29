import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "实战案例与方法论",
  description:
    "刘东生实战项目与运营方法论：AI 项目作品集（ai.liutongxue.com.cn）、9 账号 AI 混剪矩阵、30+ 餐饮商家抖音本地生活交付、10 店外卖增长漏斗与 SOP 手册及腾讯内容安全策略实践。",
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: "实战案例与方法论 | 刘东生 · Liutongxue",
    description: "把复杂运营目标拆解为可执行、可复制的 AI 工作流与 SOP 实战案例。",
    url: "/projects",
  },
};

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
