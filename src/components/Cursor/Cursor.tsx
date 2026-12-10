"use client";

/**
 * Cursor - an ink pen for mouse and trackpad users. The nib's tip is the
 * click point, and moving it leaves a line of green ink that dries up.
 *
 * Off for touch and reduced motion, where the system pointer stays.
 */
import { useEffect, useRef, useState } from "react";
import styles from "./Cursor.module.css";

const HOVER_SELECTOR = "a, button, [role='button'], input, textarea, select, label";
const DRY_MS = 600;
const MAX_WIDTH = 5;

type InkPoint = { x: number; y: number; at: number };

/** Draws the trail, thick at the nib and thinning to nothing. */
function drawInk(ctx: CanvasRenderingContext2D, ink: InkPoint[], now: number) {
  for (let i = 1; i < ink.length; i++) {
    const [a, b] = [ink[i - 1], ink[i]];
    const c = ink[i + 1] ?? b;
    ctx.lineWidth = MAX_WIDTH * Math.max(0, 1 - (now - b.at) / DRY_MS);
    ctx.beginPath();
    ctx.moveTo((a.x + b.x) / 2, (a.y + b.y) / 2);
    ctx.quadraticCurveTo(b.x, b.y, (b.x + c.x) / 2, (b.y + c.y) / 2);
    ctx.stroke();
  }
}

export function Cursor() {
  const penRef = useRef<HTMLDivElement>(null);
  const inkRef = useRef<HTMLCanvasElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    setEnabled(!reduced && !coarse);
  }, []);

  useEffect(() => {
    const pen = penRef.current;
    const canvas = inkRef.current;
    const ctx = canvas?.getContext("2d");
    if (!enabled || !pen || !canvas || !ctx) return;

    const root = document.documentElement;
    let ink: InkPoint[] = [];
    let raf = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      // Resizing a canvas resets its state, so the brush is set up here.
      ctx.scale(dpr, dpr);
      ctx.lineCap = "round";
      ctx.strokeStyle = getComputedStyle(canvas).color;
    };

    // Runs only while there is wet ink.
    const tick = (now: number) => {
      ink = ink.filter((p) => now - p.at < DRY_MS);
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      drawInk(ctx, ink, now);
      raf = ink.length ? requestAnimationFrame(tick) : 0;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      pen.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      pen.classList.add(styles.visible);
      pen.classList.toggle(styles.hover, e.target instanceof Element && !!e.target.closest(HOVER_SELECTOR));
      ink.push({ x: e.clientX, y: e.clientY, at: performance.now() });
      raf ||= requestAnimationFrame(tick);
    };
    const onLeave = () => {
      pen.classList.remove(styles.visible);
      // So the line doesn't jump across to wherever the mouse comes back.
      ink = [];
    };
    const onDown = () => pen.classList.add(styles.down);
    const onUp = () => pen.classList.remove(styles.down);

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    root.addEventListener("pointerleave", onLeave);
    root.classList.add("cursor-active");

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      root.removeEventListener("pointerleave", onLeave);
      root.classList.remove("cursor-active");
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <>
      <canvas ref={inkRef} className={styles.ink} aria-hidden="true" />
      <div ref={penRef} className={styles.pen} aria-hidden="true">
        <svg className={styles.drawing} width="46" height="46" viewBox="0 0 46 46">
          <path className={styles.barrel} d="M9 18 18 9 37 28Q42 37 38 38 37 42 28 37Z" />
          <path className={styles.band} d="M12 21 21 12 24 15 15 24Z" />
          <path className={styles.nib} d="M0 0 4 13 9 18 18 9 13 4Z" />
          <path className={styles.slit} d="M0 0 8 8" />
          <circle className={styles.hole} cx="9" cy="9" r="1.7" />
        </svg>
      </div>
    </>
  );
}
