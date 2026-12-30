"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const NAV_ITEMS: ReadonlyArray<{ href: string; label: string; external?: boolean }> = [
  { href: "/#about", label: "关于" },
  { href: "/experience", label: "经历" },
  { href: "https://ai.liutongxue.com.cn", label: "项目", external: true },
  { href: "/#contact", label: "联系我" },
];

function smoothScrollToHash(href: string): boolean {
  if (typeof window === "undefined") return false;
  const hashIndex = href.indexOf("#");
  if (hashIndex === -1) return false;
  const path = href.slice(0, hashIndex) || "/";
  if (path !== "/" && path !== window.location.pathname) return false;
  const id = href.slice(hashIndex + 1);
  const target = document.getElementById(id);
  if (!target) return false;
  target.scrollIntoView({ behavior: "smooth", block: "start" });
  history.pushState(null, "", `#${id}`);
  return true;
}

function BrandLogo() {
  return (
    <span className="bingo-logo bingo-logo--wordmark" aria-label="Liutongxue">
      <span className="bingo-logo__char bingo-logo__b">L</span>
      <span className="bingo-logo__i" aria-hidden>
        <span className="bingo-logo__i-dot" />
      </span>
      <span className="bingo-logo__char bingo-logo__n">u</span>
      <span className="bingo-logo__char bingo-logo__n">t</span>
      <span className="bingo-logo__char bingo-logo__o">o</span>
      <span className="bingo-logo__char bingo-logo__n">n</span>
      <span className="bingo-logo__char bingo-logo__g">g</span>
      <span className="bingo-logo__char bingo-logo__n">x</span>
      <span className="bingo-logo__char bingo-logo__n">u</span>
      <span className="bingo-logo__char bingo-logo__o">e</span>
      <span className="bingo-logo__pink" aria-hidden />
    </span>
  );
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="bazil-nav no-print">
      <nav className="bazil-nav__inner" aria-label="主导航">
        <Link
          href="/"
          className="bazil-nav__logo"
          onClick={() => setMobileOpen(false)}
        >
          <BrandLogo />
        </Link>

        <div className="bazil-nav__links">
          {NAV_ITEMS.map((item) =>
            item.external ? (
              <a
                key={item.href}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="bazil-nav__link"
              >
                <span>{item.label}</span>
              </a>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className="bazil-nav__link"
                onClick={(e) => {
                  if (smoothScrollToHash(item.href)) e.preventDefault();
                }}
              >
                <span>{item.label}</span>
              </Link>
            ),
          )}
        </div>

        <button
          type="button"
          className="bazil-menu"
          aria-label={mobileOpen ? "关闭菜单" : "打开菜单"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((open) => !open)}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="bazil-mobile-backdrop"
              aria-hidden
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="bazil-mobile"
            >
              {NAV_ITEMS.map((item) =>
                item.external ? (
                  <a
                    key={item.href}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bazil-mobile__link"
                    onClick={() => setMobileOpen(false)}
                  >
                    <span>{item.label}</span>
                    <span className="bazil-mobile__arrow" aria-hidden>↗</span>
                  </a>
                ) : (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="bazil-mobile__link"
                    onClick={(e) => {
                      if (smoothScrollToHash(item.href)) e.preventDefault();
                      setMobileOpen(false);
                    }}
                  >
                    <span>{item.label}</span>
                    <span className="bazil-mobile__arrow" aria-hidden>→</span>
                  </Link>
                ),
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
