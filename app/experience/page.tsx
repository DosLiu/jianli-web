import type { Metadata } from "next";
import { ExperienceListClient } from "@/components/ExperienceListClient";
import { getContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "工作经历",
  description:
    "刘东生 2016 — 2025 完整工作经历：深圳市华亿拾六传媒（30+商家抖音本地生活）、郑州市谋势文化传媒（9账号AI混剪矩阵）、阿米山手作大饭团（10店外卖月单3000+）、深圳市腾讯计算机系统有限公司（驻场内容审核与安全策略）及安阳市悠悠香职业培训学校（SEO）。",
  alternates: {
    canonical: "/experience",
  },
  openGraph: {
    title: "工作经历 | 刘东生 · Liutongxue",
    description:
      "5段真实一线履历：大厂内容安全策略、多店外卖漏斗与 SOP、AI 混剪矩阵及 30+ 商家本地生活 0→1 交付。",
    url: "/experience",
  },
};

export default function ExperiencePage() {
  const content = getContent();
  return <ExperienceListClient experiences={content.experience} />;
}
