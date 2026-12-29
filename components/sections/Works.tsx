"use client";

import "./Works.css";

interface MethodPillar {
  num: string;
  title: string;
  desc: string;
}

const PILLARS: MethodPillar[] = [
  {
    num: "01",
    title: "业务与策略拆解",
    desc: "吃透平台规则、用户需求与转化漏斗，把复杂业务目标拆解为清晰路径。",
  },
  {
    num: "02",
    title: "AI 工具与工作流",
    desc: "围绕真实业务卡点组合 AI 与效率工具，搭建可执行、提效能的落地链路。",
  },
  {
    num: "03",
    title: "SOP 与规模化复制",
    desc: "将验证跑通的方法沉淀为标准 SOP 与协作机制，让交付更稳、更易复制。",
  },
];

export function Works() {
  return (
    <section id="works" className="ops-works" aria-labelledby="works-title">
      <div className="ops-works__inner">
        <header className="ops-works__manifesto">
          <h2 id="works-title" className="ops-works__headline" data-lang="zh">
            <span>把复杂的运营目标拆解成可执行、可复制的工作流程</span>
            <span className="ops-works__headline-sub">
              让业务策略、AI 工具和团队协作真正落地
            </span>
          </h2>
        </header>

        <div className="ops-pillars" role="list" aria-label="核心运营方法论">
          {PILLARS.map((p) => (
            <article key={p.num} role="listitem" className="ops-pillar">
              <div className="ops-pillar__head">
                <h3 className="ops-pillar__title">{p.title}</h3>
                <span className="ops-pillar__num">{p.num}</span>
              </div>
              <p className="ops-pillar__desc">{p.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
