import { useState } from "react";
import styles from "./LetterDensity.module.css";
import type { LetterDensityItem } from "../../types.ts";

function ChevronUp() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="feather feather-chevron-up"
      aria-hidden="true"
      focusable="false">
      <polyline points="18 15 12 9 6 15"></polyline>
    </svg>
  );
}

function ChevronDown() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="feather feather-chevron-down"
      aria-hidden="true"
      focusable="false">
      <polyline points="6 9 12 15 18 9"></polyline>
    </svg>
  );
}

function LetterDensity({
  density,
}: {
  density: LetterDensityItem[];
}) {
  const [isExpanded, setIsExpanded] = useState(false);

  if (density.length === 0) {
    return (
      <section>
        <h2>Letter Density</h2>
        <p className={styles.emptyDefault}>
          No characters found. Start typing to see letter density.
        </p>
      </section>
    );
  }

  const visibleDensity = isExpanded ? density : density.slice(0, 5);
  const hasMoreCharacters = density.length > 5;

  return (
    <section>
      <div className={styles.wrapper}>
        <h2>Letter Density</h2>
        <ul className={styles.list}>
          {visibleDensity.map(({ letter, count, percentage }) => (
            <li className={styles.row} key={letter}>
              <span className={styles.letter}>{letter}</span>

              <div className={styles.barTrack}>
                <div
                  className={styles.bar}
                  style={{ width: `${percentage}%` }}></div>
              </div>

              <span className={styles.value}>
                {count} ({percentage.toFixed(1)}%)
              </span>
            </li>
          ))}
        </ul>

        {hasMoreCharacters && (
          <button
            type="button"
            className={styles.toggleBtn}
            onClick={() => setIsExpanded((expanded) => !expanded)}
            aria-expanded={isExpanded}>
            {isExpanded ? (
              <>
                See less <ChevronUp />
              </>
            ) : (
              <>
                See more <ChevronDown />
              </>
            )}
          </button>
        )}
      </div>
    </section>
  );
}

export default LetterDensity;
