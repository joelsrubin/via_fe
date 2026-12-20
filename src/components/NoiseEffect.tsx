type NoiseEffectProps = {
  className?: string;
};

/** Separate Noise / Texture effect layered over a section background. */
export function NoiseEffect({
  className = "inset-0",
}: NoiseEffectProps) {
  return (
    <div
      aria-hidden="true"
      className={[
        "noise-effect pointer-events-none absolute",
        className,
      ].join(" ")}
    />
  );
}
