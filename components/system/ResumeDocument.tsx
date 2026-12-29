"use client";

/**
 * 1:1 Verbatim PDF Resume Document
 * Shared by both the modal preview (ResumePreview) and the printable full page (/resume)
 * so every single word, bullet, and section matches the uploaded PDF identically.
 */
export function ResumeDocument({ compact = false }: { compact?: boolean }) {
  const headingCls = compact
    ? "text-sm font-bold text-zinc-900 border-b border-zinc-200 pb-1.5 mb-3"
    : "text-base font-bold text-zinc-900 border-b border-zinc-200 pb-2 mb-3.5 print:text-sm";
  const bodyCls = compact
    ? "text-xs sm:text-[13px] leading-relaxed text-zinc-700"
    : "text-sm leading-7 text-zinc-700 print:text-xs print:leading-relaxed";
  const titleCls = compact
    ? "text-sm font-semibold text-zinc-900"
    : "text-[15px] font-semibold text-zinc-900 print:text-xs";
  const subCls = compact
    ? "text-xs font-medium text-zinc-600"
    : "text-sm font-medium text-zinc-600 print:text-xs";
  const periodCls = compact
    ? "text-xs font-mono text-zinc-500 whitespace-nowrap"
    : "text-sm font-mono text-zinc-500 whitespace-nowrap print:text-xs";

  return (
    <article
      className={compact ? "space-y-6 text-zinc-900" : "space-y-8 text-zinc-900 print:space-y-4"}
    >
      {/* ── Header (Exact PDF — No Top Links) ── */}
      <header className="text-center border-b border-zinc-200 pb-5 print:pb-3">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 print:text-2xl">
          刘东生
        </h1>
        <p className={`${subCls} mt-2`}>男 ｜ 年龄：30岁 ｜ 17320146472</p>
        <p className={`${subCls} mt-1`}>5年工作经验</p>
      </header>

      {/* ── 个人优势 (Verbatim PDF) ── */}
      <section>
        <h2 className={headingCls}>个人优势</h2>
        <p className={bodyCls}>
          具备多年短视频运营，熟悉多账号管理、矩阵分发和本地生活运营。对互联网平台、电脑软硬件、数码产品、及各类工具有较强理解。具备AI落地与工作流搭建能力，可根据业务需求组合不同AI工具，搭建可执行的工作流并沉淀SOP，提升内容产能与交付效率。
        </p>
      </section>

      {/* ── 工作经历 (Verbatim PDF — All 5 Roles & Full Bullets) ── */}
      <section>
        <h2 className={headingCls}>工作经历</h2>
        <div className="space-y-5 print:space-y-3.5">
          {/* 1. 深圳市华亿拾六传媒 */}
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="flex flex-wrap items-baseline gap-2.5">
                <strong className={titleCls}>深圳市华亿拾六传媒</strong>
                <span className={subCls}>抖音代运营</span>
              </div>
              <span className={periodCls}>2024.08-2025.06</span>
            </div>
            <ol className={`mt-2 space-y-1 ${bodyCls}`}>
              <li>
                1.统筹管理拍摄小组，负责全品类（餐饮为主）约 30 个客户账号的抖音代运营业务，把控选题方向与成片质量，保障小组内容产能与交付节奏
              </li>
              <li>
                2.带领组员完成抖音来客账号创建、团购套餐搭建与活动配置，支撑餐饮客户本地生活业务从0到1上线，单店最快一周完成入驻到首单的闭环
              </li>
              <li>
                3.在项目中协调拍摄资源并参与一线素材采集，及时补位关键交付环节，保障客户内容按期完成
              </li>
              <li>
                4.负责组员剪辑与文案优化，统一成片质量及标准，并通过剪映、GPT等工具提升小组内容生产效率
              </li>
            </ol>
          </div>

          {/* 2. 郑州市谋势文化传媒有限公司 */}
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="flex flex-wrap items-baseline gap-2.5">
                <strong className={titleCls}>郑州市谋势文化传媒有限公司</strong>
                <span className={subCls}>抖音代运营</span>
              </div>
              <span className={periodCls}>2023.03-2024.06</span>
            </div>
            <ol className={`mt-2 space-y-1 ${bodyCls}`}>
              <li>
                1.独立负责9家教培类客户（幼儿园、青少年培训机构）的抖音代运营，以招生咨询为核心考核口径，单人并行管理9个账号
              </li>
              <li>
                2.为每个客户拆解对标账号与热门案例，明确内容定位与选题方向，输出可复用的内容框架
              </li>
              <li>
                3.搭建“广告文案策划—客户素材拍摄—AI混剪—矩阵分发”的协作生产链路，使用GPT及AI混剪工具提升批量生产效率，支撑9家客户账号的稳定内容供给
              </li>
              <li>
                4.建立多平台矩阵分发机制，放大单条内容的曝光价值；持续跟踪平台规则与数据表现，及时处理限流、违规及投流异常
              </li>
              <li>
                5.单家账号月均带来约20条有效招生咨询，为客户线下转化团队持续供量
              </li>
            </ol>
          </div>

          {/* 3. 郑州市阿米山手作大饭团 */}
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="flex flex-wrap items-baseline gap-2.5">
                <strong className={titleCls}>郑州市阿米山手作大饭团</strong>
                <span className={subCls}>外卖运营主管</span>
              </div>
              <span className={periodCls}>2020.11-2021.11</span>
            </div>
            <ol className={`mt-2 space-y-1 ${bodyCls}`}>
              <li>
                1.独立负责美团、饿了么双平台共10家门店（2家自营+8家加盟）的外卖运营
              </li>
              <li>
                2.统筹美团、饿了么活动配置及美团点金推广投放，围绕曝光—进店—下单转化漏斗每日分析并调整活动及投放策略，推动自营标杆店月单量峰值突破3000单
              </li>
              <li>
                3.主导门店线上店铺装修与视觉迭代，结合节日、季节热点更新头图、海报、菜单结构，提升进店转化与品牌记忆点
              </li>
              <li>
                4.从0到1搭建《外卖运营SOP手册》，覆盖双平台账号注册、商品上架、活动提报等核心流程，并在8家加盟店落地，统一运营动作，降低新店上手成本
              </li>
              <li>
                5.作为加盟店线上运营唯一对接人，提供活动、推广、装修一站式支持，快速响应门店日常问题
              </li>
            </ol>
          </div>

          {/* 4. 深圳市腾讯计算机系统有限公司 (Verbatim 10 Bullets + 业绩) */}
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="flex flex-wrap items-baseline gap-2.5">
                <strong className={titleCls}>深圳市腾讯计算机系统有限公司</strong>
                <span className={subCls}>内容审核</span>
              </div>
              <span className={periodCls}>2018.03-2020.04</span>
            </div>

            <div className={`mt-2 space-y-2 ${bodyCls}`}>
              <p className="font-semibold text-zinc-900">
                内容：
              </p>
              <p>软通动力 驻场外派</p>

              <div>
                <p className="mb-1">微视项目组（2018.03 - 2018.12）</p>
                <ol className="space-y-1">
                  <li>
                    1.负责微视App评论区与视频内容的安全策略执行与优化，日均审核内容约1000条，月度审核正确率保持98%以上
                  </li>
                  <li>
                    2.参与评论与视频推荐标准制定，完善“健康度”与“热门度”判定维度，推动优质内容进入热门推荐，提升评论区互动质量与用户留存
                  </li>
                  <li>
                    3.基于真实case持续迭代机器审核规则与判定标准，优化机器审核方向，降低误判与漏判风险
                  </li>
                  <li>
                    4.建立热点case收集与解读机制，结合时政及突发事件及时更新审核指引并同步团队，降低组员判断偏差与操作错误
                  </li>
                  <li>
                    5.对接平台达人，制定并管控内容行为规范，协助优质达人获得更多自然流量推荐
                  </li>
                </ol>
              </div>

              <div className="pt-1">
                <p className="mb-1">QQ&amp;QQ空间项目组（2019.01 - 2020.04）</p>
                <ol className="space-y-1">
                  <li>
                    1.负责手机QQ动态板块新业务接入，独立完成相关安全策略制度的编制与落地
                  </li>
                  <li>
                    2.针对QQ空间核心业务（扩列、空间暖说说等）进行策略审计与灰度试跑，输出优化方案并推动迭代
                  </li>
                  <li>
                    3.主导手机QQ波动星球板块从0到1冷启动，负责初期内容搬运与社区氛围搭建
                  </li>
                  <li>
                    4.定期对QQ全产品线进行安全巡查，主动识别策略漏洞并对接开发组优化产品逻辑，降低内容漏放、误判及产品安全风险
                  </li>
                  <li>
                    5.协助团队管理，负责质检总结、班次安排等日常事务
                  </li>
                </ol>
              </div>

              <div className="pt-1">
                <p className="font-semibold text-zinc-900">
                  业绩：
                </p>
                <p className="mt-0.5">
                  连续多个月度、季度获评优秀员工并担任团队骨干，多次参与跨项目组支援；任职期间职级保持每半年晋升一级
                </p>
              </div>
            </div>
          </div>

          {/* 5. 安阳市悠悠香职业培训学校 */}
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="flex flex-wrap items-baseline gap-2.5">
                <strong className={titleCls}>安阳市悠悠香职业培训学校</strong>
                <span className={subCls}>SEO</span>
              </div>
              <span className={periodCls}>2016.03-2018.01</span>
            </div>
            <ol className={`mt-2 space-y-1 ${bodyCls}`}>
              <li>
                1.负责学校线上招生获客，面向贴吧、58同城、百度知道、论坛等渠道策划并分发招生内容，通过植入联系方式及官网入口，将潜在学员引导至电话咨询环节，日均带来约5个有效咨询
              </li>
              <li>
                2.基于织梦CMS维护学校官网内容，定期更新课程介绍、学员案例、行业资讯等页面，保持网站活跃度与搜索引擎收录
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* ── 教育经历 (Verbatim PDF) ── */}
      <section>
        <h2 className={headingCls}>教育经历</h2>
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div className="flex flex-wrap items-baseline gap-3">
              <strong className={titleCls}>东北大学</strong>
              <span className={subCls}>本科</span>
              <span className={subCls}>计算机科学与技术</span>
            </div>
            <span className={periodCls}>2020-2023</span>
          </div>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div className="flex flex-wrap items-baseline gap-3">
              <strong className={titleCls}>郑州工商学院</strong>
              <span className={subCls}>大专</span>
              <span className={subCls}>财务管理</span>
            </div>
            <span className={periodCls}>2017-2020</span>
          </div>
        </div>
      </section>

      {/* ── 社交主页 (Verbatim PDF Bottom Section) ── */}
      <section>
        <h2 className={headingCls}>社交主页</h2>
        <div className={`flex flex-col gap-1 ${bodyCls}`}>
          <a
            href="https://jianli.liutongxue.com.cn"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline w-fit"
          >
            jianli.liutongxue.com.cn
          </a>
          <a
            href="https://ai.liutongxue.com.cn"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline w-fit"
          >
            ai.liutongxue.com.cn
          </a>
        </div>
      </section>
    </article>
  );
}
