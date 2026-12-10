"use client";

/**
 * Story - a four-panel ink comic that slides sideways as the page scrolls.
 * Each background bleeds in like ink, then Raduan walks on and acts out the
 * chapter in two poses. The artwork is made by scripts/story-art/render.mjs.
 *
 * Scroll-driven only, no timers. Reduced motion stacks the panels (CSS).
 */
import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, type MotionStyle, type MotionValue } from "framer-motion";
import { Container } from "@/components/Container/Container";
import { SectionHeading } from "@/components/SectionHeading/SectionHeading";
import styles from "./Story.module.css";

/** `art` names the files: /story/{art}.webp, plus -a and -b for the poses. */
const CHAPTERS = [
  {
    art: "dhaka",
    place: "Dhaka",
    title: "One question",
    text: "Every story starts with a question. Mine was: how does this thing work? I asked it about engines, about gears, about anything with moving parts, until a university in Dhaka finally called it mechanical engineering.",
    alt: "Comic panel: Raduan by the river in Dhaka, holding a gear up to the light, then thinking, a rickshaw beside him",
  },
  {
    art: "export",
    place: "Dhaka",
    title: "Bigger machines",
    text: "Then the machines got bigger. Suddenly I was running production and shipping bicycles across three continents. The bikes got to see the world. I stayed on the dock, wondering when it would be my turn.",
    alt: "Comic panel: Raduan in a hard hat on the dock, looking out at a cargo ship, then waving it goodbye",
  },
  {
    art: "toronto",
    place: "Toronto",
    title: "A blinking cursor",
    text: "So I followed them. I landed in Toronto for an MBA in Technology and Innovation. By day, business school. By night, a blinking cursor. I taught myself to code, then to talk to AI. Just a hobby, I told everyone.",
    alt: "Comic panel: Raduan coding on the floor in a graduation cap above snowy Toronto, then jumping for joy",
  },
  {
    art: "today",
    place: "Today",
    title: "Not just a hobby",
    text: "It was never just a hobby. Today I work in IT as a developer and AI specialist, building the kind of machines I used to wonder about. I still ask the same question: how does this thing work? Only now, I get to write the answer.",
    alt: "Comic panel: Raduan walking into the office with a glowing neural network in his hand, then fist-bumping a robot",
  },
];

/** Scroll beats, as fractions of the track: rest on a panel, then slide. */
const PAN_STOPS = [0.13, 0.27, 0.42, 0.56, 0.71, 0.85];
const PAN_TO = ["0%", "-100%", "-100%", "-200%", "-200%", "-300%"];
/** Per panel: [he starts walking on, he has arrived, he changes pose]. */
const BEATS = [
  [-1, -0.5, 0.06],
  [0.15, 0.29, 0.35],
  [0.44, 0.58, 0.64],
  [0.73, 0.87, 0.93],
];

export function Story() {
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: enter } = useScroll({
    target: trackRef,
    offset: ["start end", "start start"],
  });
  const { scrollYProgress: pan } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });
  const x = useTransform(pan, PAN_STOPS, PAN_TO);

  return (
    <section id="story" className={styles.section} aria-labelledby="story-heading">
      <Container>
        <SectionHeading
          id="story-heading"
          eyebrow="My story"
          title={
            <>
              From mechanical to <em>software and AI</em>
            </>
          }
          subtitle={
            <a href="#profile" className="marker">
              In a hurry? Skip to my profile <span aria-hidden="true">↓</span>
            </a>
          }
        />
      </Container>

      <div ref={trackRef} className={styles.track}>
        <div className={styles.frame}>
          <motion.ol className={styles.world} style={{ x }}>
            {CHAPTERS.map((chapter, i) => (
              <Panel key={chapter.art} index={i} enter={enter} pan={pan} />
            ))}
          </motion.ol>
        </div>
      </div>
    </section>
  );
}

type PanelProps = {
  index: number;
  enter: MotionValue<number>;
  pan: MotionValue<number>;
};

function Panel({ index, enter, pan }: PanelProps) {
  const { art, place, title, text, alt } = CHAPTERS[index];
  const [start, arrive, swap] = BEATS[index];

  // The first panel inks in as the section scrolls into view; the rest as
  // they slide on.
  const fromEnter = useTransform(enter, [0.25, 0.85], [0, 1]);
  const fromPan = useTransform(pan, [start, arrive - 0.02], [0, 1]);
  const drawn = index === 0 ? fromEnter : fromPan;

  const walkOn = useTransform(drawn, [0.35, 1], ["-16%", "0%"]);
  const onStage = useTransform(drawn, [0.35, 0.6], [0, 1]);
  // Functions, not ranges: framer-motion runs scroll-linked opacity ranges as a
  // native timeline, which here tracks the page instead of the comic.
  const before = useTransform(pan, (p) => (p < swap ? 1 : 0));
  const after = useTransform(pan, (p) => (p < swap ? 0 : 1));
  // The new pose lands with a small hop.
  const hop = useTransform(pan, [swap, swap + 0.012, swap + 0.03], ["0%", "-3%", "0%"]);

  return (
    <motion.li
      className={styles.panel}
      style={{ "--drawn": drawn } as unknown as MotionStyle}
    >
      <div className={styles.picture}>
        <Image src={`/story/${art}.webp`} alt={alt} fill quality={88} sizes="100vw" className={styles.ink} />
        <motion.div className={styles.layer} style={{ x: walkOn, opacity: onStage }}>
          <motion.div className={styles.layer} style={{ opacity: before }}>
            <Image src={`/story/${art}-a.webp`} alt="" fill quality={88} sizes="100vw" />
          </motion.div>
          <motion.div className={`${styles.layer} ${styles.nextPose}`} style={{ opacity: after, y: hop }}>
            <Image src={`/story/${art}-b.webp`} alt="" fill quality={88} sizes="100vw" />
          </motion.div>
        </motion.div>
      </div>
      <div className={styles.caption}>
        <p className={styles.place}>
          Chapter {index + 1}. {place}
        </p>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.text}>{text}</p>
      </div>
    </motion.li>
  );
}
