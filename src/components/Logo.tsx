import { useId } from "react";

type Props = {
  className?: string;
  /** Play the one-time draw-in (arc traced, dot pops) — see Navigation. */
  intro?: boolean;
};

/**
 * EdenCode brand mark: an orange-gradient "C" (#EB612E -> #F4A135) with a
 * solid orange dot, shown directly on the page background.
 *
 * Wrap it in an element with the `logo-hover` class to let the dot orbit the
 * inside of the C on hover.
 */
export function Logo({ className = "", intro = false }: Props) {
  const gradId = useId();

  return (
    <svg
      viewBox="60 60 392 392"
      className={`${className} ${intro ? "logo-intro" : ""}`}
      role="img"
      aria-label="EdenCode"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={gradId} x1="0.15" y1="0" x2="0.85" y2="1">
          <stop offset="0" stopColor="#EB612E" />
          <stop offset="1" stopColor="#F4A135" />
        </linearGradient>
      </defs>
      <path
        className="logo-arc"
        pathLength={1}
        d="M356.4 148 A148 148 0 1 0 356.4 364"
        fill="none"
        stroke={`url(#${gradId})`}
        strokeWidth="72"
        strokeLinecap="round"
      />
      <g className="logo-pop">
        <circle className="logo-dot" cx="352" cy="256" r="35" fill="#EB612E" />
      </g>
    </svg>
  );
}
