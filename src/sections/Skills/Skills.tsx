"use client";

/**
 * Skills - five skill groups as full-width hairline rows: serif group name
 * on the left, the skills on the right.
 */
import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/Container/Container";
import { SectionHeading } from "@/components/SectionHeading/SectionHeading";
import { skillGroups } from "@/data/skills";
import { EASE_OUT_EXPO } from "@/lib/motion";
import styles from "./Skills.module.css";

export function Skills() {
  const reduced = useReducedMotion();

  return (
    <section
      id="skills"
      className={styles.section}
      aria-labelledby="skills-heading"
    >
      <Container>
        <SectionHeading
          id="skills-heading"
          eyebrow="Toolkit"
          title={
            <>
              Strategy to <em>ship</em>
            </>
          }
          subtitle="Product craft, AI fluency and enough engineering to build it myself"
        />

        <div className={styles.groups}>
          {skillGroups.map((g, i) => (
            <motion.div
              key={g.label}
              className={styles.group}
              initial={reduced ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.8,
                ease: EASE_OUT_EXPO,
                delay: i * 0.06,
              }}
            >
              <h3 className={styles.groupLabel}>
                <span className={styles.groupIndex}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                {g.label}
              </h3>
              <ul className={styles.pills}>
                {g.pills.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
