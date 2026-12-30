import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { LenisProvider } from "@/components/system/LenisProvider";
import { TimeThemeProvider } from "@/components/system/TimeThemeProvider";
import { Atmosphere } from "@/components/system/Atmosphere";
import { IntroLoader } from "@/components/system/IntroLoader";
import { PageTransition } from "@/components/system/PageTransition";
import { ResumePreview } from "@/components/system/ResumePreview";
import "./globals.css";

const fontSans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const fontBazilHero = Inter({
  subsets: ["latin"],
  variable: "--font-bazil-hero",
  display: "swap",
  axes: ["opsz"],
});

const fontMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const SITE_URL = "https://jianli.liutongxue.com.cn";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "刘东生（Liutongxue）· 5年互联网运营 · AI 业务落地 · AI原生产品经理",
    template: "%s | 刘东生 · Liutongxue",
  },
  description:
    "刘东生（Liutongxue）个人简历主页 — 5年互联网运营与业务增长经验，曾任腾讯（驻场）内容安全策略、10店外卖运营主管、30+餐饮商家抖音本地生活代运营统筹，具备 AI 工具链与工作流落地能力，期望方向：AI 原生产品经理。",
  keywords: [
    "刘东生",
    "Liutongxue",
    "DosLiu",
    "AI原生产品经理",
    "AI业务落地",
    "AI工作流",
    "互联网运营",
    "短视频矩阵运营",
    "抖音本地生活",
    "外卖运营SOP",
    "个人简历",
  ],
  authors: [{ name: "刘东生", url: SITE_URL }],
  creator: "刘东生 (Liutongxue)",
  publisher: "刘东生",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "profile",
    locale: "zh_CN",
    url: SITE_URL,
    siteName: "刘东生 · Liutongxue",
    title: "刘东生（Liutongxue）· 5年互联网运营 · AI 业务落地",
    description:
      "5年互联网运营实战（腾讯内容安全策略 · 10店外卖月单3000+ · 30+抖音本地生活商家 0→1）× AI 工作流搭建与 SOP 沉淀，期望成为 AI 原生产品经理。",
    images: [
      {
        url: "/images/portrait/dos-hero.png",
        width: 1024,
        height: 1024,
        alt: "刘东生（Liutongxue）个人主页",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "刘东生（Liutongxue）· 5年互联网运营 · AI 业务落地",
    description:
      "5年互联网运营实战 × AI 工作流搭建与 SOP 沉淀，AI 项目作品集：ai.liutongxue.com.cn。",
    images: ["/images/portrait/dos-hero.png"],
  },
  icons: { icon: "/favicon.svg" },
  verification: {
    other: {
      "bytedance-verification-code": "vqeCIYnbw0MOJvgI9JR9",
      "shenma-site-verification": "0dbafde713781af63501b7dfe253a867_1798533356",
      sogou_site_verification: "qfZmypXS2p",
    },
  },
};

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "刘东生 · Liutongxue 个人简历网站",
      alternateName: "Liutongxue",
      inLanguage: "zh-CN",
      description:
        "刘东生（Liutongxue）的个人简历与方法论主页，展示 5 年互联网运营履历、AI 业务落地工作流及联系方式。",
      publisher: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profilepage`,
      url: SITE_URL,
      name: "刘东生（Liutongxue）个人简历主页",
      inLanguage: "zh-CN",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      mainEntity: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "刘东生",
      alternateName: ["Liutongxue", "DosLiu", "刘同学"],
      url: SITE_URL,
      image: `${SITE_URL}/images/portrait/dos-badge-sea.jpg`,
      jobTitle: "互联网运营 · AI 业务落地（期望成为 AI 原生产品经理）",
      description:
        "具备 5 年互联网与短视频运营实战经验，覆盖腾讯内容安全策略、10 家外卖门店双平台漏斗增长（标杆店月单 3000+）与 30+ 商家抖音本地生活 0→1 交付；擅长组合 AI 工具搭建可执行工作流并沉淀 SOP。",
      telephone: "+86-17320146472",
      sameAs: ["https://ai.liutongxue.com.cn", "https://github.com/DosLiu"],
      alumniOf: [
        {
          "@type": "CollegeOrUniversity",
          name: "东北大学",
          department: "计算机科学与技术（本科）",
        },
        {
          "@type": "CollegeOrUniversity",
          name: "郑州工商学院",
          department: "财务管理（大专）",
        },
      ],
      knowsAbout: [
        "AI 原生产品经理",
        "AI 工作流搭建",
        "AI 业务落地",
        "互联网运营",
        "抖音本地生活运营",
        "短视频矩阵分发",
        "外卖增长漏斗",
        "内容安全策略",
        "SOP 流程沉淀",
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "刘东生（Liutongxue）的核心履历与优势是什么？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "刘东生拥有 5 年互联网运营经验，先后在腾讯（驻场，微视与 QQ 安全策略，月度正确率 98%+ 且每半年晋升）、阿米山手作大饭团（10 店外卖运营主管，标杆店月单 3000+ 并沉淀 SOP 手册）、谋势文化传媒（单人并行 9 家教培账号 AI 混剪矩阵，单号月均约 20 条有效咨询）及华亿拾六传媒（统筹小组交付约 30 个餐饮为主商家抖音本地生活 0→1，最快 1 周首单）扎根一线，现专注 AI 工作流与 AI 业务落地方向。",
          },
        },
        {
          "@type": "Question",
          name: "在哪里可以查看刘东生的 AI 项目作品集与完整简历？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "完整个人简历与 5 段工作经历可访问 https://jianli.liutongxue.com.cn（打印版位于 /resume），真实运转中的 AI 工具与工作流作品集位于 https://ai.liutongxue.com.cn，电话与微信同号：17320146472。",
          },
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      suppressHydrationWarning
      className={`${fontSans.variable} ${fontBazilHero.variable} ${fontMono.variable}`}
    >
      <head>
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLMs.txt" />
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
        />
        <script
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var s=sessionStorage.getItem('dosliu:intro-seen:v1')==='1';var r=window.matchMedia('(prefers-reduced-motion: reduce)').matches;if(!s&&!r){document.documentElement.dataset.intro='running';}document.documentElement.dataset.colorMode='light';document.documentElement.classList.remove('dark');}catch(e){}})();`,
          }}
        />
      </head>
      <body className="antialiased">
        <TimeThemeProvider>
          <LenisProvider>
            <Atmosphere />
            <IntroLoader />
            <Navbar />
            <PageTransition />
            <main className="min-h-screen">{children}</main>
            <ResumePreview />
            <Footer />
          </LenisProvider>
        </TimeThemeProvider>
      </body>
    </html>
  );
}
