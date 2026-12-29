"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Phone,
  Sparkles,
} from "lucide-react";
import "./Contact.css";

const PHONE_DISPLAY = "173 2014 6472";
const PHONE_RAW = "17320146472";

function WeChatIcon({ size = 15 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
      <path d="M9.5,4C5.36,4 2,6.69 2,10c0,1.89 1.08,3.56 2.78,4.66L4,17l2.5-1.25C7.13,15.91 8.3,16 9.5,16C9.65,16 9.79,16 9.94,16C9.81,15.43 9.75,14.85 9.75,14.25C9.75,11.5 12.41,9.25 15.75,9.25C16.17,9.25 16.59,9.29 17,9.36C16.5,6.27 13.3,4 9.5,4M6.5,8.5A1,1 0 0,1 7.5,9.5A1,1 0 0,1 6.5,10.5A1,1 0 0,1 5.5,9.5A1,1 0 0,1 6.5,8.5M11.5,8.5A1,1 0 0,1 12.5,9.5A1,1 0 0,1 11.5,10.5A1,1 0 0,1 10.5,9.5A1,1 0 0,1 11.5,8.5M22,14.25C22,12.04 19.4,10.25 16.25,10.25C13,10.25 10.5,12.04 10.5,14.25C10.5,16.46 13,18.25 16.25,18.25C16.92,18.25 17.59,18.18 18.21,18L20,19L19.5,17.41C20.96,16.6 22,15.5 22,14.25M14.5,13.25A0.75,0.75 0 0,1 15.25,14A0.75,0.75 0 0,1 14.5,14.75A0.75,0.75 0 0,1 13.75,14A0.75,0.75 0 0,1 14.5,13.25M17.75,13.25A0.75,0.75 0 0,1 18.5,14A0.75,0.75 0 0,1 17.75,14.75A0.75,0.75 0 0,1 17,14A0.75,0.75 0 0,1 17.75,13.25Z" />
    </svg>
  );
}

export function Contact() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const copyPhone = async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(PHONE_RAW);
      ok = true;
    } catch {
      const input = document.createElement("input");
      input.value = PHONE_RAW;
      input.style.position = "fixed";
      input.style.opacity = "0";
      document.body.appendChild(input);
      input.select();
      try {
        ok = document.execCommand("copy");
      } catch {
        ok = false;
      }
      input.remove();
    }
    if (ok) {
      setCopied(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section id="contact" className="cband" aria-labelledby="contact-title">
      <div className="cband__inner">
        <div className="cband__left">
          <h2 id="contact-title" className="cband__lede" data-lang="zh">
            <span>好的产品是实践出来的、不是只画出来的</span>
            <span>代码、用户、模型每多走一轮，它就更像我心里的样子</span>
          </h2>
        </div>

        <div className="cband__right">
          {/* Top Row: 2 Equal-Width Pills */}
          <div className="cband__pills">
            <a
              href="https://ai.liutongxue.com.cn"
              target="_blank"
              rel="noopener noreferrer"
              className="cband__pill"
            >
              <Sparkles size={14} strokeWidth={1.9} />
              <span>AI 项目作品集</span>
              <ArrowUpRight size={13} strokeWidth={2} className="cband__pill-arrow" />
            </a>

            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent("bingo:resume:open"))}
              className="cband__pill"
            >
              <FileText size={14} strokeWidth={1.9} />
              <span>在线简历</span>
              <ArrowUpRight size={13} strokeWidth={2} className="cband__pill-arrow" />
            </button>
          </div>

          {/* Bottom Row: Primary Phone + WeChat One-Click Copy Bar */}
          <button
            type="button"
            onClick={copyPhone}
            className="cband__primary"
            aria-label={`复制手机号 ${PHONE_DISPLAY}（微信同号）`}
          >
            <span className="cband__primary-num">
              <Phone size={15} strokeWidth={2} />
              <span>{PHONE_DISPLAY}</span>
            </span>
            <span className="cband__primary-sep" aria-hidden="true" />
            <span className="cband__primary-wx">
              {copied ? (
                <>
                  <Check size={14} strokeWidth={2.4} />
                  <span>已复制号码</span>
                </>
              ) : (
                <>
                  <WeChatIcon size={15} />
                  <span>微信同号 · 点击复制</span>
                  <Copy size={13} strokeWidth={2} />
                </>
              )}
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
