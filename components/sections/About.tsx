"use client";

import { motion } from "framer-motion";
import { Education } from "@/components/sections/Education";
import { TencentBadge } from "@/components/ui/lanyard/TencentBadge";
import { getContent } from "@/lib/content";

export function About() {
  const about = getContent().about.zh;

  return (
    <section id="about" className="about-section" aria-labelledby="about-title">
      <div className="about-shell">
        <motion.div
          className="about-badge-column"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="about-lanyard-scene about-lanyard-scene--vector">
            {/* 后续替换真人照片时，只需把 photoSrc 改成你的照片路径 */}
            <TencentBadge
              photoSrc="/images/portrait/dos-badge-sea.jpg?v=4"
              rtxId="v_ldosliu"
              chineseName="刘东生"
              roleLine="PCG · 平台与内容事业群"
            />
          </div>
        </motion.div>

        <motion.div
          className="about-copy"
          data-lang="zh"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 id="about-title" className="about-copy__headline" data-lang="zh">
            <span>{about.headline}</span>
            <span className="about-copy__headline-accent">{about.headlineAccent}</span>
          </h2>

          <div className="about-copy__body">
            {(about.blocks ?? about.paragraphs.map((text) => ({ lead: undefined, text }))).map((item) => (
              <p key={item.text} className="about-copy__p">
                {item.lead ? <strong className="about-copy__lead">{item.lead}</strong> : null}
                {item.text}
              </p>
            ))}
          </div>

          <Education />
        </motion.div>
      </div>
    </section>
  );
}
