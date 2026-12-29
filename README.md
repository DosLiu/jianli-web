# jianli-web · 刘东生的个人简历网站

基于 Bingo 模板深度定制的个人简历与作品集网站（Next.js + React + Tailwind CSS + Framer Motion + Three.js 3D 工牌）。

## 快速开始

```bash
npm install
npm run dev     # 启动开发服务器 http://localhost:3000
npm run build   # 生产构建检查
npm run start   # 启动生产服务
```

## 页面与交互亮点

- **首屏 Hero**：大字排版视差交互、履历机构条、一键预览简历与联系入口
- **关于我 + 3D 物理工牌**：可拖拽、甩动与点击翻转的 3D 定制工牌 + 教育经历条（郑州工商学院 → 东北大学）
- **职业轨迹地图**：五段工作经历（安阳 → 深圳 → 郑州 → 深圳）交互式地理航线地图与详情时间线 `/experience`
- **项目与方法论**：横向焦点画廊 + 6 篇深度案例拆解 `/projects/[slug]` + AI 项目作品集外链 (`ai.liutongxue.com.cn`)
- **联系我（我的三面）**：3D 扇形卡片轮播 + 手机号/微信号一键复制
- **隐藏交互彩蛋**：
  - `⌘K` / `Ctrl+K` 快捷命令面板
  - 反引号 `` ` `` 极客终端（支持 `whoami`、`hire-me`、`dosos` 等命令）
  - 长按左上角 `DosLiu.` Logo 进入可拖拽窗口桌面 `Dos OS`
  - 像素小狐狸伴侣与互动问答（内置完整简历 FAQ，亦可配置 `MOONSHOT_API_KEY` / `ANTHROPIC_API_KEY` 接入大模型）

## 核心内容位置

- 全部双语简历文案：`content/content.json`
- AI 小狐狸人设档案：`content/agent.md`、`lib/pet-faq.ts`
- 在线完整打印简历：`app/resume/page.tsx`、`components/system/ResumePreview.tsx`
