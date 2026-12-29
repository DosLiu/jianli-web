"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

const LOGOS = [
  { name: "Tencent 腾讯", src: "/images/logos/tencent.svg?v=3", width: 168, height: 36 },
  { name: "阿米山大饭团", src: "/images/logos/amishan.svg?v=4", width: 172, height: 36 },
  { name: "华亿拾六传媒", src: "/images/logos/huayi.svg?v=5", width: 172, height: 36 },
] as const;

export function HeroLogoStrip() {
  const prefersReduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const reduce = mounted && Boolean(prefersReduce);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={reduce ? { duration: 0 } : { duration: 0.7, delay: 0.95, ease: [0.16, 1, 0.3, 1] }}
      className="bazil-hero__logos"
      aria-label="曾就职于腾讯（驻场）、阿米山大饭团、华亿拾六传媒"
    >
      <ul className="bazil-hero__logos-row">
        {LOGOS.map((logo) => (
          <li key={logo.name} className="bazil-hero__logo" title={logo.name}>
            <Image
              src={logo.src}
              alt={logo.name}
              width={logo.width}
              height={logo.height}
              unoptimized
              className="bazil-hero__logo-img"
            />
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
