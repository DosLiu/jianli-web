"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const STORAGE_KEY = "dosliu:intro-seen:v1";

const LOADER_WORDS = [
  "你好",
  "互联网运营",
  "短视频矩阵",
  "本地生活",
  "AI工作流",
  "SOP沉淀",
  "实干增长",
  "Liutongxue",
  "欢迎",
] as const;

function LoaderLogo() {
  return (
    <span className="intro-loader__logo" aria-label="Liutongxue">
      <span>L</span>
      <span className="intro-loader__logo-i" aria-hidden>
        <span />
      </span>
      <span>utongxue</span>
      <span className="intro-loader__logo-dot" aria-hidden />
    </span>
  );
}

export function IntroLoader() {
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [shouldRun, setShouldRun] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (reduce || typeof window === "undefined") {
      delete document.documentElement.dataset.intro;
      return;
    }

    let seen = false;
    try {
      seen = window.sessionStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      seen = false;
    }

    if (seen) {
      delete document.documentElement.dataset.intro;
      return;
    }

    document.documentElement.dataset.intro = "running";
    setShouldRun(true);
    setVisible(true);
    return () => {
      delete document.documentElement.dataset.intro;
      delete document.documentElement.dataset.introMounted;
    };
  }, [reduce]);

  useEffect(() => {
    if (!exiting) return;
    document.documentElement.dataset.introMounted = "true";
  }, [exiting]);

  useEffect(() => {
    if (!shouldRun || typeof window === "undefined") return;

    const startExit = window.setTimeout(() => setExiting(true), 2400);
    const remove = window.setTimeout(() => {
      try {
        window.sessionStorage.setItem(STORAGE_KEY, "1");
      } catch {
        /* ignore */
      }
      setVisible(false);
      setShouldRun(false);
      delete document.documentElement.dataset.intro;
    }, 3800);

    return () => {
      window.clearTimeout(startExit);
      window.clearTimeout(remove);
      delete document.documentElement.dataset.intro;
    };
  }, [shouldRun]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden
          className="intro-loader"
          data-exiting={exiting ? "true" : "false"}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18, delay: 0.08 }}
        >
          <span className="intro-loader__curtain" />
          <span className="intro-loader__panel intro-loader__panel--left" />
          <span className="intro-loader__panel intro-loader__panel--right" />
          <span className="intro-loader__blade" />

          <motion.div
            className="intro-loader__brand"
            initial={false}
            animate={
              exiting
                ? { opacity: 0, y: -10, scale: 0.985 }
                : { opacity: 1, y: 0, scale: 1 }
            }
            transition={
              exiting
                ? { duration: 0.24, ease: [0.76, 0, 0.24, 1] }
                : { duration: 0.36, delay: 0.18, ease: [0.16, 1, 0.3, 1] }
            }
          >
            <div className="intro-loader__word-drum" aria-hidden>
              <div className="intro-loader__word-track">
                {LOADER_WORDS.map((word) => (
                  <span key={word}>{word}</span>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            className="intro-loader__corner"
            initial={{ opacity: 1, x: 0, y: 0, scale: 1 }}
            animate={
              exiting
                ? { opacity: 0, x: 36, y: 28, scale: 0.94 }
                : { opacity: 1, x: 0, y: 0, scale: 1 }
            }
            transition={
              exiting
                ? { duration: 0.42, delay: 0.56, ease: [0.76, 0, 0.24, 1] }
                : { duration: 0.18, ease: [0.16, 1, 0.3, 1] }
            }
          >
            <LoaderLogo />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
