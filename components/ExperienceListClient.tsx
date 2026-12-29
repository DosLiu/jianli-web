"use client";

import Link from "next/link";
import { ArrowLeft, ArrowUpRight, FileText, MapPin } from "lucide-react";
import type { ExperienceItem } from "@/lib/types";
import "./ExperienceListClient.css";

const KEY_RESULTS: Record<string, string> = {
  "huayi-shiliu": "30+ 商家统筹 · 单店最快 1 周首单",
  "moushi-media": "单人并行 9 账号 · 单号月均 ~20 咨询",
  "amishan-delivery": "标杆店月单 3,000+ · 8 店 SOP 落地",
  "tencent-trust-safety": "日均 ~1,000 条 · 98%+ 正确率 · 每半年晋升",
  "youyouxiang-seo": "多渠道线索获客 · 日均 ~5 有效咨询",
};

export function ExperienceListClient({ experiences }: { experiences: ExperienceItem[] }) {
  return (
    <div className="exp-page">
      <div className="exp-page__inner">
        <div className="exp-page__top">
          <Link href="/" className="exp-page__back">
            <ArrowLeft size={14} strokeWidth={2} />
            <span>返回首页</span>
          </Link>
        </div>

        <header className="exp-page__hero">
          <h1 className="exp-page__title" data-lang="zh">
            工作经历
          </h1>
        </header>

        <section className="exp-timeline" aria-label="五段工作经历时间轴">
          <span className="exp-timeline__rail" aria-hidden="true" />
          {experiences.map((exp, idx) => {
            const data = exp.zh;
            const highlight = KEY_RESULTS[exp.slug];
            return (
              <article key={exp.slug} id={exp.slug} className="exp-item">
                <span className="exp-item__dot" aria-hidden="true" />

                <header className="exp-item__head">
                  <div className="exp-item__main">
                    <div className="exp-item__company-row">
                      <h2 className="exp-item__company">{data.company}</h2>
                      <span className="exp-item__role">{data.role}</span>
                    </div>
                    <div className="exp-item__meta">
                      <span className="exp-item__period">{data.period}</span>
                      <span className="exp-item__sep" aria-hidden="true">
                        ·
                      </span>
                      <span className="exp-item__loc">
                        <MapPin size={12} strokeWidth={1.9} aria-hidden="true" />
                        <span>{data.location}</span>
                      </span>
                    </div>
                  </div>
                  <span className="exp-item__index" aria-hidden="true">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </header>

                {highlight ? <p className="exp-item__highlight">{highlight}</p> : null}

                <ul className="exp-item__bullets">
                  {data.bullets.map((bullet, j) => (
                    <li key={j}>{bullet}</li>
                  ))}
                </ul>

                {data.techStack && data.techStack.length > 0 ? (
                  <div className="exp-item__chips" aria-label="核心能力关键词">
                    {data.techStack.map((tech) => (
                      <span key={tech} className="exp-item__chip">
                        {tech}
                      </span>
                    ))}
                  </div>
                ) : null}
              </article>
            );
          })}
        </section>

        <footer className="exp-page__footer">
          <Link href="/" className="exp-page__footer-btn exp-page__footer-btn--ghost">
            <ArrowLeft size={15} strokeWidth={2} />
            <span>返回首页</span>
          </Link>
          <button
            type="button"
            className="exp-page__footer-btn exp-page__footer-btn--dark"
            onClick={() => window.dispatchEvent(new CustomEvent("bingo:resume:open"))}
          >
            <FileText size={15} strokeWidth={1.9} />
            <span>查看在线简历</span>
            <ArrowUpRight size={14} strokeWidth={2} />
          </button>
        </footer>
      </div>
    </div>
  );
}
