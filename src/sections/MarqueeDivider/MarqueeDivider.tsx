/**
 * MarqueeDivider - a still row of keywords between the hero and the
 * profile, dot-separated. Wraps to a second centred line where it must.
 */
import styles from "./MarqueeDivider.module.css";

const KEYWORDS = [
  "Next.js",
  "React Native",
  "AI agent workflows",
  "Claude API",
  "PostgreSQL",
  "Product strategy",
  "iOS & Android",
  "Internal tools",
  "Power BI",
  "Jobs-to-Be-Done",
];

export function MarqueeDivider() {
  return (
    <section className={styles.section} aria-hidden="true">
      <ul className={styles.row}>
        {KEYWORDS.map((k) => (
          <li key={k} className={styles.label}>
            {k}
          </li>
        ))}
      </ul>
    </section>
  );
}
