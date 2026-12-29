<div align="center">

# Liutongxue · 刘东生个人简历网站

**5年互联网运营 · AI 业务落地 · 期望成为 AI 原生产品经理**

[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-149ECA?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

[在线简历主页](https://jianli.liutongxue.com.cn) · [AI 项目作品集](https://ai.liutongxue.com.cn) · [完整工作经历](https://jianli.liutongxue.com.cn/experience) · [打印版简历](https://jianli.liutongxue.com.cn/resume)

</div>

---

## 项目简介

`jianli-web` 是刘东生（`Liutongxue`）的个人简历与方法论官网源代码，基于 **Next.js 16 (App Router)** 全量重构与深度瘦身，面向招聘方、合作方及 AI 搜索引擎打造轻量、高可读性的个人名片体验。

## 核心亮点

- **极简杂志风首屏（Hero）**
  - 居中 3D 人物与大字视差联动（`期望成为 · AI原生 产品经理`），支持悬停实心/描边互换动效。
  - 对称履历概览与核心经历品牌 LOGO 条（腾讯、阿米山大饭团、华亿拾六传媒），直达在线简历弹窗与底部联系区。
- **纯矢量物理交互工牌（About）**
  - 放弃厚重的 WebGL 依赖，采用纯 HTML/SVG + 原生 `requestAnimationFrame` 物理弹簧实现高清 **腾讯 V 岗绿工牌**（支持拖拽摆动、松手回弹与 3D 正反面翻转，正面接入真人证件照，背面 1:1 矢量复刻腾讯五动物文化插画）。
  - 清晰拆分为「业务交付」与「AI 落地」两段核心优势，搭配郑州工商学院与东北大学真实官方校徽。
- **深色方法论展区（Works）**
  - 聚焦两行核心理念与三栏方法论卡片（`01 业务与策略拆解` · `02 AI 工具与工作流` · `03 SOP 与规模化复制`），克制留白、黑白纯色层次分明。
- **紧凑收尾联系区（Contact）**
  - 左侧收束宣言，右侧等宽排列 `AI 项目作品集 ↗`、`在线简历 ↗` 及 **手机/微信同号一键复制主按钮**。
- **1:1 还原 PDF 的在线简历 & 独立经历时间轴**
  - `/experience`：独立五段工作经历时间轴卡片页，附单行战绩高光条与能力关键词。
  - `/resume` & 首页弹窗：共享 [ResumeDocument.tsx](components/system/ResumeDocument.tsx)，逐字还原最新简历 PDF 内容，支持浏览器一键打印 / 另存为 PDF。
- **完整的 SEO + GEO（AI 搜索引擎优化）**
  - 内置标准 [`/llms.txt`](public/llms.txt) 与 [`/llms-full.txt`](public/llms-full.txt)，并在 `<head>` 声明 `alternate` 入口。
  - 注入 Schema.org `@graph` 结构化知识图谱（`WebSite` + `ProfilePage` + `Person` + `FAQPage`），全站补齐独立路由 `Metadata`、`Canonical` 与语义化 `<h1>`。
  - [`robots.txt`](app/robots.ts) 显式放行 `GPTBot`、`OAI-SearchBot`、`PerplexityBot`、`ClaudeBot`、`Bytespider` 等主流 AI 爬虫，[`sitemap.xml`](app/sitemap.ts) 自动覆盖全站静态路由。

---

## 页面结构

| 路由 | 说明 |
| --- | --- |
| `/` | 首页（首屏 Hero → 关于我与交互工牌 → 深色方法论展区 → 联系我） |
| `/experience` | 完整 5 段工作经历时间轴详情页（2016 — 2025） |
| `/resume` | 1:1 还原 PDF 的标准简历页，支持一键打印 / 存为 PDF |
| `/projects` & `/projects/[slug]` | 实战案例列表与深度拆解静态页 |
| `/llms.txt` & `/llms-full.txt` | 面向大模型与 AI 搜索引擎的纯文本履历索引与完整资料 |

---

## 目录结构

```text
├── app/
│   ├── layout.tsx                 # 全局布局、字体、SEO 元数据与 JSON-LD 知识图谱
│   ├── page.tsx                   # 首页四屏编排
│   ├── globals.css                # 精简后的全局样式（~57 KB）
│   ├── robots.ts / sitemap.ts     # 搜索引擎与 AI 爬虫规则及动态站点地图
│   ├── experience/                # 工作经历时间轴页
│   ├── resume/                    # 可打印完整简历页
│   ├── projects/                  # 案例列表与动态详情页
│   └── contact/                   # 独立联系页
├── components/
│   ├── layout/                    # Navbar、Footer
│   ├── sections/                  # Hero、HeroLogoStrip、About、Education、Works、Contact
│   ├── system/                    # ResumeDocument、ResumePreview、IntroLoader、PageTransition 等
│   └── ui/lanyard/                # TencentBadge 纯矢量物理交互工牌
├── content/
│   └── content.json               # 履历与案例结构化数据源
└── public/
    ├── llms.txt / llms-full.txt   # GEO 大模型抓取文件
    ├── fonts/                     # 首屏中文标题字重子集
    └── images/                    # 首屏人物图、工卡照、真实校徽、公司矢量 LOGO
```

---

## 技术栈

- **框架**：Next.js 16.1.6（App Router / 静态预渲染）+ React 19 + TypeScript 5
- **样式与动效**：Tailwind CSS 4 + 模块化组件 CSS + Framer Motion + Lenis 平滑滚动
- **图标与字体**：Lucide React + `Inter` / `JetBrains Mono` / 子集化中文大字

---

## 本地运行与构建

```bash
# 安装依赖
npm install

# 启动本地开发服务（http://127.0.0.1:3000）
npm run dev

# 生产构建（16 个页面全量静态预渲染）
npm run build

# 启动生产服务
npm run start
```

### 部署说明

推荐使用 **Vercel** 导入仓库自动部署（Framework Preset 选择 **Next.js**，构建命令 `npm run build`），绑定自定义域名 `jianli.liutongxue.com.cn` 后即可自动生效 `sitemap.xml`、`robots.txt` 与 `/llms.txt`。
