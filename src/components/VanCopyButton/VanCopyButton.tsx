"use client";

/**
 * VanCopyButton - copies an email address, then a van collects the letter and
 * drives off as the receipt. The copy happens on press, never after the van.
 * Idea and van drawing adapted from "Depot" by Code and Chill (21st.dev).
 */
import { useEffect, useState } from "react";
import styles from "./VanCopyButton.module.css";

const DONE_MS = 2000;

type Phase = "idle" | "driving" | "done";

export function VanCopyButton({ email }: { email: string }) {
  const [phase, setPhase] = useState<Phase>("idle");

  useEffect(() => {
    if (phase !== "done") return;
    const id = window.setTimeout(() => setPhase("idle"), DONE_MS);
    return () => window.clearTimeout(id);
  }, [phase]);

  async function copy() {
    if (phase === "driving") return;
    try {
      await navigator.clipboard.writeText(email);
      setPhase("driving");
    } catch {
      // Clipboard blocked (permissions / insecure context) - fall back to mail client.
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <>
      <button
        type="button"
        className={styles.button}
        data-phase={phase}
        onClick={copy}
        aria-label={`Copy email address ${email}`}
      >
        <span className={styles.label}>
          <span className={styles.email}>{email}</span>
          <span className={styles.hint}>Copy</span>
        </span>
        {phase === "driving" && <VanScene onEnd={() => setPhase("done")} />}
        <span className={styles.done} aria-hidden="true">
          Email copied ✓
        </span>
      </button>
      <span className={styles.status} role="status">
        {phase === "idle" ? "" : "Email copied"}
      </span>
    </>
  );
}

/**
 * The letter sits between two layers of the same van, so it reads as in front
 * of the cargo bay but behind the shutter that closes over it.
 */
function VanScene({ onEnd }: { onEnd: () => void }) {
  return (
    <svg
      className={styles.scene}
      viewBox="0 0 332 62"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <linearGradient id="van-beam">
        <stop className={styles.beamNear} />
        <stop className={styles.beamFar} offset="1" />
      </linearGradient>
      <path className={styles.road} d="M-20 47.5H352" />
      <g
        className={styles.drive}
        // Wheels and body bubble their own animationend; only the trip counts.
        onAnimationEnd={(e) => e.target === e.currentTarget && onEnd()}
      >
        <g className={styles.body}>
          <path className={styles.speed} d="M-24 12h18M-30 21h22M-22 30h17" />
          <path fill="url(#van-beam)" d="M116 24 155 16v18l-39-5z" />
          <path
            className={styles.shell}
            d="M4 34V9q0-5 5-5h71v8h17l10 10h5q5 0 5 6v6z"
          />
          <path className={styles.stripe} d="M4 26.5h112.8v4H4z" />
          <rect className={styles.bay} x="30" y="8" width="32" height="24" rx="1.2" />
          <path className={styles.glass} d="M82.5 14h6.9v7h-6.9zM91 14h5l7.6 7H91z" />
          <rect className={styles.lamp} x="113.6" y="23.8" width="3.4" height="3.6" rx="1.4" />
          <text className={styles.name} x="7" y="19.4" textLength="20" lengthAdjust="spacingAndGlyphs">
            RADUAN
          </text>
        </g>
        <Wheel x={22} />
        <Wheel x={99} />
      </g>

      <g className={styles.letter}>
        <rect x="-8" y="-5.5" width="16" height="11" rx="1" />
        <path d="M-7.5-5 0 1l7.5-6" />
      </g>

      <g className={styles.drive}>
        <g className={styles.body}>
          <g className={styles.shutter}>
            <rect x="30" y="8" width="32" height="24" />
            <path d="M30 12h32M30 16h32M30 20h32M30 24h32M30 28h32M30 31.5h32" />
          </g>
        </g>
      </g>
    </svg>
  );
}

function Wheel({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 36.5)`}>
      <g className={styles.wheel}>
        <circle className={styles.tyre} r="7.5" />
        <circle className={styles.rim} r="4.2" />
        <path className={styles.spokes} d="M0-4.2v8.4M-3.6-2.1l7.2 4.2M-3.6 2.1l7.2-4.2" />
      </g>
    </g>
  );
}
