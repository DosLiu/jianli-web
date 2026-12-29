"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { FileText, Printer, X } from "lucide-react";
import { ResumeDocument } from "@/components/system/ResumeDocument";

export function ResumePreview() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("bingo:resume:open", onOpen as EventListener);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("bingo:resume:open", onOpen as EventListener);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const tileSvg = `<svg xmlns='http://www.w3.org/2000/svg' width='300' height='210'><text x='50%' y='50%' fill='rgba(120,120,130,0.08)' font-family='ui-monospace, SFMono-Regular, Menlo, monospace' font-size='15' letter-spacing='3' text-anchor='middle' dominant-baseline='middle' transform='rotate(-18 150 105)'>刘东生 · 仅供预览</text></svg>`;
  const tileUrl = `url("data:image/svg+xml;utf8,${encodeURIComponent(tileSvg)}")`;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="resume-preview"
          role="dialog"
          aria-modal="true"
          aria-label="在线简历预览"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <motion.div
            className="resume-preview__shell"
            initial={{ y: 18, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 12, opacity: 0 }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            onMouseDown={(e) => e.stopPropagation()}
          >
            <header className="resume-preview__top">
              <span className="resume-preview__title">
                <FileText size={15} strokeWidth={1.7} aria-hidden />
                在线简历预览
              </span>
              <div className="resume-preview__actions">
                <Link
                  className="resume-preview__download"
                  href="/resume"
                  onClick={() => setOpen(false)}
                >
                  <Printer size={13} className="inline mr-1" />
                  完整版 / 打印 PDF
                </Link>
                <button
                  type="button"
                  className="resume-preview__close"
                  onClick={() => setOpen(false)}
                  aria-label="关闭"
                >
                  <X size={16} strokeWidth={1.6} />
                </button>
              </div>
            </header>

            <div className="resume-preview__body resume-preview__body--sheet">
              <div className="resume-sheet" style={{ backgroundImage: tileUrl }}>
                <ResumeDocument compact />
              </div>
            </div>

            <footer className="resume-preview__foot">
              此预览仅供查看 · 电话 / 微信同号：173 2014 6472
            </footer>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
