"use client";

import type { PointerEvent as ReactPointerEvent } from "react";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import "./TencentBadge.css";

type TencentBadgeProps = {
  /** 后续换真人照片时，直接替换这个路径即可 */
  photoSrc?: string;
  rtxId?: string;
  chineseName?: string;
  roleLine?: string;
};

function rubberband(offset: number, limit: number, constant = 0.72) {
  const sign = offset < 0 ? -1 : 1;
  const abs = Math.abs(offset);
  return sign * ((abs * limit * constant) / (limit + constant * abs));
}

function TencentWordmark({
  className,
  color = "#FFFFFF",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 180 30"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Tencent 腾讯"
    >
      <text
        x="4"
        y="22.5"
        fill={color}
        fontFamily="'Inter', 'Segoe UI', Arial, sans-serif"
        fontWeight="800"
        fontStyle="italic"
        fontSize="21.5"
        letterSpacing="-0.5"
      >
        Tencent
      </text>
      <g transform="translate(106, 0) skewX(-10)">
        <text
          x="0"
          y="22"
          fill={color}
          fontFamily="'PingFang SC', 'Microsoft YaHei', 'Noto Sans SC', sans-serif"
          fontWeight="800"
          fontSize="19.5"
          letterSpacing="1"
        >
          腾讯
        </text>
      </g>
    </svg>
  );
}

function TencentBackArt({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 540 856"
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="腾讯五动物文化图案工卡背面"
    >
      {/* ── 1. Four Color-Blocked Quadrants ── */}
      <rect x="0" y="0" width="270" height="428" fill="#33A54F" />
      <rect x="0" y="428" width="270" height="428" fill="#002B84" />
      <rect x="270" y="0" width="270" height="218" fill="#002B84" />
      <rect x="270" y="218" width="270" height="210" fill="#110E42" />
      <rect x="270" y="428" width="270" height="428" fill="#33A54F" />

      {/* ── 2. Giraffe (长颈鹿) — Neck splits cleanly at y=428 ── */}
      <path d="M 135 190 L 184 172 L 270 428 L 134 428 Z" fill="#002B84" />
      <path d="M 134 428 L 270 428 L 424 856 L 132 856 Z" fill="#110E42" />

      <path
        d="M 4 38
           C 30 14, 68 20, 95 48
           L 103 10
           C 104 4, 114 4, 115 10
           L 120 42
           C 130 40, 140 40, 150 42
           L 155 10
           C 156 4, 166 4, 167 10
           L 175 48
           C 202 22, 240 16, 270 40
           C 256 76, 224 90, 186 76
           L 196 116
           C 188 156, 174 186, 158 202
           L 112 202
           C 96 186, 82 156, 74 116
           L 84 76
           C 46 88, 16 74, 4 38 Z"
        fill="#002B84"
      />
      <path
        d="M 88 73
           L 63 109
           L 74 130
           C 74 162, 86 186, 108 198
           C 116 174, 117 136, 114 106
           C 108 91, 98 81, 88 73 Z"
        fill="#F0F4FA"
      />
      <path
        d="M 183 73
           L 207 110
           L 194 132
           C 194 164, 182 186, 162 198
           C 154 174, 153 136, 156 106
           C 162 91, 172 81, 183 73 Z"
        fill="#F0F4FA"
      />
      <path
        d="M 134 156
           C 146 168, 162 194, 172 214
           C 162 232, 146 250, 134 252
           C 122 250, 106 232, 96 214
           C 106 194, 122 168, 134 156 Z"
        fill="#110E42"
      />

      {/* ── 3. Penguin (企鹅) ── */}
      <path
        d="M 404 20
           C 438 20, 456 48, 459 86
           C 464 112, 476 144, 480 164
           C 482 174, 476 178, 470 172
           L 462 158
           C 458 172, 452 182, 444 188
           C 455 190, 463 195, 462 201
           L 349 201
           C 348 195, 356 190, 366 188
           C 358 182, 352 172, 348 158
           L 340 172
           C 334 178, 329 174, 331 164
           C 335 144, 346 112, 351 86
           C 354 48, 372 20, 404 20 Z"
        fill="#33A54F"
      />

      {/* ── 4. Dove / Flying Bird (飞鸟) ── */}
      <path
        d="M 326 330
           C 310 332, 296 340, 288 349
           C 300 347, 314 345, 326 346 Z"
        fill="#33A54F"
      />
      <path
        d="M 368 298
           C 394 298, 412 316, 412 342
           L 493 262
           C 514 282, 518 318, 504 344
           L 532 344
           C 528 386, 506 414, 482 428
           L 360 428
           C 336 412, 323 382, 323 346
           C 323 316, 342 298, 368 298 Z"
        fill="#F0F4FA"
      />

      {/* ── 5. Bee (蜜蜂) ── */}
      <path
        d="M 16 490
           C 20 478, 28 472, 36 473
           C 39 474, 38 480, 32 482
           C 27 484, 24 488, 22 494 Z"
        fill="#33A54F"
      />
      <path d="M 0 484 C 30 484, 48 504, 48 530 C 48 539, 46 547, 43 554 L 0 554 Z" fill="#33A54F" />
      <path d="M 0 570 L 52 570 C 56 579, 57 588, 55 596 L 0 596 Z" fill="#33A54F" />
      <path d="M 0 611 L 52 611 C 42 630, 22 644, 0 647 Z" fill="#33A54F" />
      <path
        d="M 18 532
           C 22 522, 34 522, 52 528
           C 84 538, 108 554, 106 576
           C 104 598, 82 606, 62 598
           C 40 588, 22 558, 18 532 Z"
        fill="#F0F4FA"
      />

      {/* ── 6. Dolphin (海豚) ── */}
      <path
        d="M 184 780
           C 188 748, 198 730, 196 710
           C 184 630, 236 556, 332 540
           C 386 531, 442 540, 482 558
           C 502 548, 522 544, 540 544
           L 540 756
           C 492 706, 444 668, 396 648
           C 332 634, 248 672, 184 780 Z"
        fill="#002B84"
      />
      <path
        d="M 188 784
           C 234 686, 300 622, 368 620
           C 384 620, 398 632, 412 646
           C 404 634, 404 628, 410 628
           C 464 654, 512 694, 540 738
           L 540 780
           C 496 720, 444 680, 386 664
           C 392 700, 408 734, 424 762
           C 388 756, 354 732, 336 694
           C 286 704, 234 738, 196 786
           C 192 790, 186 789, 188 784 Z"
        fill="#F0F4FA"
      />
    </svg>
  );
}

export function TencentBadge({
  photoSrc = "/images/portrait/dos-hero.png?v=3",
  rtxId = "v_ldosliu",
  chineseName = "刘东生",
  roleLine = "PCG · 平台与内容事业群",
}: TencentBadgeProps) {
  const [flipped, setFlipped] = useState(false);
  const [dragging, setDragging] = useState(false);

  const strapRef = useRef<HTMLDivElement>(null);
  const rigRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const frontRef = useRef<HTMLDivElement>(null);
  const backRef = useRef<HTMLDivElement>(null);
  const frontSheenRef = useRef<HTMLDivElement>(null);
  const backSheenRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);

  // Pure physics state driven by native requestAnimationFrame (immune to prefers-reduced-motion)
  const phys = useRef({
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    tx: 0,
    ty: 0,
    flip: 0,
    vFlip: 0,
    tFlip: 0,
    hx: 0,
    hy: 0,
    thx: 0,
    thy: 0,
    dragging: false,
    startX: 0,
    startY: 0,
    baseX: 0,
    baseY: 0,
    lastClientX: 0,
    lastClientY: 0,
    lastTime: 0,
    throwVx: 0,
    throwVy: 0,
    moved: false,
  });

  const rafRef = useRef<number | null>(null);
  const lastFrameRef = useRef<number>(0);

  const applyDOM = () => {
    const p = phys.current;
    const strap = strapRef.current;
    const rig = rigRef.current;
    const card = cardRef.current;
    const front = frontRef.current;
    const back = backRef.current;
    const shadow = shadowRef.current;

    if (strap) {
      const baseLen = (rig?.offsetTop || 120) + 14;
      const dy = Math.max(44, baseLen + p.y);
      const angle = (-Math.atan2(p.x, dy) * 180) / Math.PI;
      const len = Math.hypot(p.x, dy);
      strap.style.height = `${len.toFixed(2)}px`;
      strap.style.transform = `rotate(${angle.toFixed(2)}deg)`;
    }

    if (rig) {
      const posAngle = Math.max(-24, Math.min(24, -p.x * 0.11));
      const velAngle = Math.max(-16, Math.min(16, -p.vx * 0.014));
      const rotZ = posAngle + velAngle;
      rig.style.transform = `translate3d(${p.x.toFixed(2)}px, ${p.y.toFixed(2)}px, 0) rotateZ(${rotZ.toFixed(2)}deg)`;
    }

    if (card) {
      const dragTiltY = Math.max(-18, Math.min(18, (p.x / 220) * 18));
      const dragTiltX = Math.max(-12, Math.min(12, -(p.y / 135) * 12));
      const rotY = p.flip + dragTiltY + p.hx * 11;
      const rotX = dragTiltX - p.hy * 8;
      card.style.transform = `rotateY(${rotY.toFixed(2)}deg) rotateX(${rotX.toFixed(2)}deg)`;
    }

    // Explicit 90-degree midpoint swap guarantees zero backface-visibility GPU bugs
    const showingBack = p.flip > 90;
    if (front) {
      front.style.visibility = showingBack ? "hidden" : "visible";
      front.style.pointerEvents = showingBack ? "none" : "auto";
    }
    if (back) {
      back.style.visibility = showingBack ? "visible" : "hidden";
      back.style.pointerEvents = showingBack ? "auto" : "none";
    }

    const sheenPct = (50 + p.hx * 36 + p.x * 0.18).toFixed(1);
    const sheenOpacity = Math.min(1, 0.55 + Math.hypot(p.hx, p.hy) * 0.4).toFixed(2);
    const sheenGradient = `linear-gradient(125deg, transparent 22%, rgba(255,255,255,0.22) ${sheenPct}%, rgba(255,255,255,0.04) calc(${sheenPct}% + 14%), transparent 78%)`;
    if (frontSheenRef.current) {
      frontSheenRef.current.style.backgroundImage = sheenGradient;
      frontSheenRef.current.style.opacity = sheenOpacity;
    }
    if (backSheenRef.current) {
      backSheenRef.current.style.backgroundImage = sheenGradient;
      backSheenRef.current.style.opacity = sheenOpacity;
    }

    if (shadow) {
      const sx = p.x * 0.42;
      const scale = Math.max(0.84, Math.min(1.12, 1 + (p.y / 135) * 0.1));
      shadow.style.transform = `translate3d(${sx.toFixed(2)}px, 0, 0) scaleX(${scale.toFixed(3)})`;
    }
  };

  const ensureLoop = () => {
    if (rafRef.current !== null) return;
    lastFrameRef.current = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.032, Math.max(0.001, (now - lastFrameRef.current) / 1000));
      lastFrameRef.current = now;
      const p = phys.current;

      if (p.dragging) {
        // Snappy 1:1 follow while pointer is held down
        const follow = 1 - Math.exp(-32 * dt);
        const prevX = p.x;
        const prevY = p.y;
        p.x += (p.tx - p.x) * follow;
        p.y += (p.ty - p.y) * follow;
        p.vx = (p.x - prevX) / dt;
        p.vy = (p.y - prevY) / dt;
      } else {
        // Under-damped lanyard pendulum spring on release (2-3 crisp oscillations)
        const kx = 165;
        const cx = 10.5;
        const ky = 195;
        const cy = 13.5;

        const ax = -kx * (p.x - p.tx) - cx * p.vx;
        const ay = -ky * (p.y - p.ty) - cy * p.vy;
        p.vx += ax * dt;
        p.vy += ay * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
      }

      // Smooth 3D flip spring
      const kFlip = 200;
      const cFlip = 22;
      const aFlip = -kFlip * (p.flip - p.tFlip) - cFlip * p.vFlip;
      p.vFlip += aFlip * dt;
      p.flip += p.vFlip * dt;

      // Smooth hover tilt interpolation
      const hFollow = 1 - Math.exp(-14 * dt);
      p.hx += (p.thx - p.hx) * hFollow;
      p.hy += (p.thy - p.hy) * hFollow;

      applyDOM();

      const settled =
        !p.dragging &&
        Math.abs(p.x - p.tx) < 0.08 &&
        Math.abs(p.y - p.ty) < 0.08 &&
        Math.abs(p.vx) < 0.5 &&
        Math.abs(p.vy) < 0.5 &&
        Math.abs(p.flip - p.tFlip) < 0.08 &&
        Math.abs(p.vFlip) < 0.5 &&
        Math.abs(p.hx - p.thx) < 0.004 &&
        Math.abs(p.hy - p.thy) < 0.004;

      if (settled) {
        p.x = p.tx;
        p.y = p.ty;
        p.vx = 0;
        p.vy = 0;
        p.flip = p.tFlip;
        p.vFlip = 0;
        p.hx = p.thx;
        p.hy = p.thy;
        applyDOM();
        rafRef.current = null;
        return;
      }

      rafRef.current = window.requestAnimationFrame(step);
    };

    rafRef.current = window.requestAnimationFrame(step);
  };

  useEffect(() => {
    applyDOM();
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const triggerFlip = () => {
    setFlipped((prev) => {
      const next = !prev;
      phys.current.tFlip = next ? 180 : 0;
      ensureLoop();
      return next;
    });
  };

  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    const isMouse = e.pointerType === "mouse";
    if (isMouse && e.button !== 0) return;
    // Never preventDefault on touchstart/pointerdown so vertical page scrolling stays 100% native
    if (isMouse) {
      e.preventDefault();
    }

    const p = phys.current;
    const now = performance.now();
    let touchAxis: "undecided" | "horizontal" | "vertical" = isMouse ? "horizontal" : "undecided";
    p.dragging = isMouse;
    p.startX = e.clientX;
    p.startY = e.clientY;
    p.baseX = p.x;
    p.baseY = p.y;
    p.lastClientX = e.clientX;
    p.lastClientY = e.clientY;
    p.lastTime = now;
    p.throwVx = 0;
    p.throwVy = 0;
    p.moved = false;
    if (isMouse) {
      setDragging(true);
      ensureLoop();
    }

    const onMove = (ev: PointerEvent) => {
      const dx = ev.clientX - p.startX;
      const dy = ev.clientY - p.startY;
      const dist = Math.hypot(dx, dy);

      if (!isMouse) {
        if (touchAxis === "undecided") {
          if (dist < 10) return;
          if (Math.abs(dy) >= Math.abs(dx) * 0.9) {
            // Vertical scroll intent: release control to native browser scroll
            touchAxis = "vertical";
            p.moved = true;
            cleanup(false);
            return;
          }
          touchAxis = "horizontal";
          p.dragging = true;
          setDragging(true);
        }
        if (touchAxis !== "horizontal") return;
      }

      if (dist > 8) {
        p.moved = true;
      }
      const t = performance.now();
      const dtMs = Math.max(4, t - p.lastTime);
      p.throwVx = ((ev.clientX - p.lastClientX) / dtMs) * 1000;
      p.throwVy = ((ev.clientY - p.lastClientY) / dtMs) * 1000;
      p.lastClientX = ev.clientX;
      p.lastClientY = ev.clientY;
      p.lastTime = t;

      p.tx = rubberband(p.baseX + dx, isMouse ? 220 : 120, 0.78);
      p.ty = isMouse ? rubberband(p.baseY + dy, 135, 0.65) : 0;
      ensureLoop();
    };

    const cleanup = (allowFlip: boolean) => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onCancel);
      window.removeEventListener("blur", onCancel);

      const wasClick = allowFlip && !p.moved;
      p.dragging = false;
      p.tx = 0;
      p.ty = 0;
      // Hand off release throw velocity into pendulum spring
      p.vx = Math.max(-1200, Math.min(1200, p.throwVx * 0.55));
      p.vy = isMouse ? Math.max(-900, Math.min(900, p.throwVy * 0.45)) : 0;
      setDragging(false);
      ensureLoop();

      if (wasClick) {
        triggerFlip();
      }
    };

    const onUp = () => cleanup(true);
    const onCancel = () => cleanup(false);

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onCancel);
    window.addEventListener("blur", onCancel);
  };

  const handleCardHoverMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || phys.current.dragging || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    phys.current.thx = Math.max(-1, Math.min(1, nx));
    phys.current.thy = Math.max(-1, Math.min(1, ny));
    ensureLoop();
  };

  const handleCardHoverLeave = () => {
    if (phys.current.dragging) return;
    phys.current.thx = 0;
    phys.current.thy = 0;
    ensureLoop();
  };

  return (
    <div
      className="tbadge-stage"
      data-dragging={dragging ? "true" : "false"}
      aria-label="腾讯 V 岗风格交互工卡，支持拖拽晃动与点击翻面"
    >
      {/* Dynamic V-post Green Woven Lanyard Strap anchored at top center */}
      <div ref={strapRef} className="tbadge-strap" aria-hidden="true">
        <div className="tbadge-strap__weave">
          <span className="tbadge-strap__text">Tencent 腾讯 · {rtxId}</span>
        </div>
      </div>

      {/* Movable Pendulum Rig (clasp + 3D flippable PVC card) */}
      <div ref={rigRef} className="tbadge-rig">
        <svg
          className="tbadge-clasp"
          viewBox="0 0 64 58"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <rect
            x="16"
            y="2"
            width="32"
            height="17"
            rx="7"
            stroke="#1A1D21"
            strokeWidth="4.2"
            fill="none"
          />
          <rect x="26" y="18" width="12" height="9" rx="3" fill="#22262C" />
          <rect x="28" y="20" width="8" height="2" rx="1" fill="#4B525C" />
          <path d="M32 26V48" stroke="#1A1D21" strokeWidth="5.2" strokeLinecap="round" />
          <path d="M32 30C38 30 40 36 37 42" stroke="#1A1D21" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M30.5 28V45" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" strokeLinecap="round" />
        </svg>

        {/* Interactive 3D Flippable PVC Badge */}
        <div
          ref={cardRef}
          className="tbadge-card"
          role="button"
          tabIndex={0}
          aria-pressed={flipped}
          aria-label={flipped ? "点击翻回工卡正面" : "点击翻转查看工卡背面"}
          onDragStart={(e) => e.preventDefault()}
          onPointerDown={handlePointerDown}
          onPointerMove={handleCardHoverMove}
          onPointerLeave={handleCardHoverLeave}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              triggerFlip();
            }
          }}
        >
          {/* ════════ FRONT FACE (Authentic Tencent V-Post Green Layout) ════════ */}
          <div ref={frontRef} className="tbadge-face tbadge-face--front">
            <span className="tbadge-slot" aria-hidden="true" />

            <div className="tbadge-photo">
              <Image
                src={photoSrc}
                alt={`${chineseName} 证件照`}
                fill
                priority
                sizes="300px"
                draggable={false}
                className="tbadge-photo__img"
              />
            </div>

            <div className="tbadge-green">
              <div className="tbadge-green__identity">
                <div className="tbadge-green__id">{rtxId}</div>
                <div className="tbadge-green__divider" aria-hidden="true" />
                <div className="tbadge-green__meta">
                  <span className="tbadge-green__name">{chineseName}</span>
                  <span className="tbadge-green__role">{roleLine}</span>
                </div>
              </div>
            </div>

            <div ref={frontSheenRef} className="tbadge-sheen" aria-hidden="true" />
          </div>

          {/* ════════ BACK FACE (1:1 Tencent Five-Animal Geometric Illustration) ════════ */}
          <div ref={backRef} className="tbadge-face tbadge-face--back">
            <TencentBackArt className="tbadge-back__art" />
            <span className="tbadge-slot tbadge-slot--back" aria-hidden="true" />
            <div ref={backSheenRef} className="tbadge-sheen" aria-hidden="true" />
          </div>
        </div>
      </div>

      <div ref={shadowRef} className="tbadge-shadow" aria-hidden="true" />
    </div>
  );
}
