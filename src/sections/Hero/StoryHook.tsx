/**
 * StoryHook - Raduan leaping into the hero's sky, inviting people to the
 * story below. Reuses the comic's jumping pose, cropped in the CSS.
 */
import Image from "next/image";
import styles from "./StoryHook.module.css";

export function StoryHook() {
  return (
    <a href="#story" className={styles.hook}>
      <span className={styles.bubble}>
        From engines to AI...
        <strong className={styles.cta}>
          Read my story{" "}
          <span className={styles.arrow} aria-hidden="true">
            ↓
          </span>
        </strong>
      </span>
      <span className={styles.figure}>
        <Image
          src="/story/toronto-b.webp"
          alt=""
          width={2400}
          height={1350}
          priority
          quality={88}
          sizes="(max-width: 767px) 480px, 1000px"
          className={styles.pose}
        />
      </span>
    </a>
  );
}
