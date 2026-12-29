"use client";

import Image from "next/image";

export function Education() {
  return (
    <section id="education" className="education-strip" aria-label="教育经历">
      <div className="education-strip__inner">
        <div className="education-school">
          <span className="education-school__crest">
            <Image
              src="/images/crests/zzgs.png"
              alt="郑州工商学院校徽"
              fill
              sizes="72px"
              className="education-school__crest-img"
            />
          </span>
          <span className="education-school__text">
            <span className="education-school__name" data-lang="zh">
              郑州工商学院
            </span>
            <span className="education-school__degree">
              财务管理（大专）· 2017 — 2020
            </span>
          </span>
        </div>

        <div className="education-school" data-state="next">
          <span className="education-school__crest">
            <Image
              src="/images/crests/neu.png"
              alt="东北大学校徽"
              fill
              sizes="72px"
              className="education-school__crest-img"
            />
          </span>
          <span className="education-school__text">
            <span className="education-school__name" data-lang="zh">
              东北大学
            </span>
            <span className="education-school__degree">
              计算机科学与技术（本科）· 2020 — 2023
            </span>
          </span>
        </div>
      </div>
    </section>
  );
}
