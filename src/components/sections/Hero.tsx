import Image from "next/image";
/**
 * Hero
 * Desktop (1440): section 632 high; wordmark 254 × 152 centered, top at 260;
 *   texture reaches y=752 underneath the wave (wave box 632 → 752).
 * Mobile (390): section 528 high; wordmark 147 × 88 centered, top at 220;
 *   first wave ≈28 high, starting at y=527.
 */
export function Hero() {
  return (
    <section
      aria-label="Via"
      className="relative z-10 mb-[27px] h-[528px] text-cream md:mb-0 md:h-[632px]"
    >
      {/* Texture extends past the hero box to sit underneath the wave. */}
      <div
        aria-hidden="true"
        className="hero-texture absolute inset-x-0 top-0 h-[555px] md:h-[751px]"
      />

      <div className="relative z-10 flex justify-center pt-[220px] md:pt-[260px]">
        <Image
          src="/logo.svg"
          alt="Via"
          width={254}
          height={152}
          priority
          className="h-[88px] w-[147px] md:h-[152px] md:w-[254px]"
        />
      </div>
    </section>
  );
}
