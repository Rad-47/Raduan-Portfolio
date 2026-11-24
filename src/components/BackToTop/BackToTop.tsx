"use client";

/**
 * BackToTop - floating circular button, scrolls to top on click.
 *
 * Shows only past the hero, while scrolling up (the moment someone wants
 * the top), and never over the footer, which has its own "Back to top".
 * Scrolling down to read hides it, so it doesn't sit on text on phones.
 */
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { EASE_OUT_EXPO } from "@/lib/motion";
import styles from "./BackToTop.module.css";

/** Ignore scroll jitter smaller than this when reading direction. */
const SCROLL_INTENT_PX = 12;

export function BackToTop() {
  const [isPastHero, setIsPastHero] = useState(false);
  const [isScrollingUp, setIsScrollingUp] = useState(false);
  const [isFooterInView, setIsFooterInView] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setIsPastHero(y > window.innerHeight * 0.6);
      if (Math.abs(y - lastY) > SCROLL_INTENT_PX) {
        setIsScrollingUp(y < lastY);
        lastY = y;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const footer = document.querySelector("footer");
    const io = new IntersectionObserver(([entry]) =>
      setIsFooterInView(entry.isIntersecting),
    );
    if (footer) io.observe(footer);

    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  const visible = isPastHero && isScrollingUp && !isFooterInView;

  const onClick = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? "auto" : "smooth",
    });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          className={styles.btn}
          onClick={onClick}
          aria-label="Back to top"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
          whileTap={{ scale: 0.94 }}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 19V5" />
            <path d="m5 12 7-7 7 7" />
          </svg>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
