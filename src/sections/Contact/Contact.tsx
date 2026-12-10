"use client";

/**
 * Contact - closing CTA. The headline panel tilts in 3D toward the pointer,
 * CTAs are magnetic, and copying the email sends a van off with the letter.
 */
import { useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { Container } from "@/components/Container/Container";
import { Magnetic } from "@/components/Magnetic/Magnetic";
import { SocialIcons } from "@/components/SocialIcons/SocialIcons";
import { VanCopyButton } from "@/components/VanCopyButton/VanCopyButton";
import styles from "./Contact.module.css";

const EMAIL = "raduanridu2669@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/raduan-rahman-redu/";
const MAX_TILT_DEG = 4;

export function Contact() {
  const panelRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const spring = { stiffness: 120, damping: 18, mass: 0.6 };
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-MAX_TILT_DEG, MAX_TILT_DEG]), spring);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [MAX_TILT_DEG, -MAX_TILT_DEG]), spring);

  function onMove(e: React.PointerEvent) {
    const el = panelRef.current;
    if (!el || reduced || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  }

  function onLeave() {
    mx.set(0);
    my.set(0);
  }

  return (
    <section id="contact" className={styles.section} aria-labelledby="contact-heading">
      <Container>
        <div className={styles.stage} onPointerMove={onMove} onPointerLeave={onLeave}>
          <motion.div
            ref={panelRef}
            className={styles.panel}
            style={reduced ? undefined : { rotateX, rotateY }}
          >
            <span className={styles.eyebrow}>What&apos;s next?</span>
            <h2 id="contact-heading" className={styles.title}>
              Let&apos;s build something
              <br />
              <em>people actually use</em>
            </h2>
            <p className={styles.lead}>
              Hiring for product, or have an idea worth shipping? My inbox is open.
            </p>

            <div className={styles.actions}>
              <Magnetic strength={16}>
                <a href={`mailto:${EMAIL}`} className={styles.primary}>
                  Say hello
                  <span aria-hidden="true">→</span>
                </a>
              </Magnetic>
              <Magnetic strength={10}>
                <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className={styles.secondary}>
                  Connect on LinkedIn ↗
                </a>
              </Magnetic>
            </div>

            <div className={styles.footerRow}>
              <VanCopyButton email={EMAIL} />
              <SocialIcons />
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
