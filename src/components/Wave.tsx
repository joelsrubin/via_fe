type WaveProps = {
  /**
   * Fill colour of the wave body.
   * about: mobile #A1AEC1, desktop #9DA9BD (blends into the About section).
   * navy: matches the navy Select Clients / Footer background.
   */
  tone: "about" | "navy";
  className?: string;
};

const TONE_CLASS = {
  about: "text-about-wave md:text-about",
  navy: "text-navy",
} as const;

/**
 * Wave divider placeholder. Replace the path with the Figma wave export,
 * keeping `viewBox` proportional so `preserveAspectRatio="none"` can stretch
 * it to the spec heights (hero: 28 mobile / 120 desktop; divider: 52 / 154).
 */
export function Wave({ tone, className }: WaveProps) {
  return (
    <svg
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={[TONE_CLASS[tone], "pointer-events-none block", className]
        .filter(Boolean)
        .join(" ")}
    >
      <path
        fill="currentColor"
        d="M0,46 C220,0 440,0 660,46 C900,96 1140,104 1440,38 L1440,120 L0,120 Z"
      />
    </svg>
  );
}
