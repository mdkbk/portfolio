import s from "./Signal.module.css";

/** Signature mark in the top-left corner. */
export default function Logo({ name }: { name: string }) {
  return (
    <a href="#top" className={s.logo} aria-label={`${name}, back to top`}>
      <svg viewBox="293 266 94 56" fill="none" aria-hidden="true">
        <path
          d="M300,310 C305,290 310,272 316,272 C322,272 318,300 322,300 C327,300 330,272 336,272 C342,272 338,302 344,302 C350,302 352,285 358,280 M296,318 C320,312 350,312 384,306"
          stroke="currentColor"
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx={366} cy={276} r={3.2} fill="var(--madder)" />
      </svg>
    </a>
  );
}
