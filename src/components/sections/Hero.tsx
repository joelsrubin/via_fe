import Image from "next/image";

/**
 * Hero
 * Desktop (1440): section 660 high; wordmark 254 × 152 centered, top at 260;
 *   navy base + 35% Overlay texture, masked into the transparent wave at the
 *   bottom so the textured About background shows through.
 * Mobile (390): section 528 high; wordmark 147 × 88 centered, top at 220;
 *   wave cutout scaled to 42px at the bottom edge.
 */
export function Hero() {
  return (
    <section
      aria-label="Via"
      className="relative z-10 h-[528px] text-cream md:h-[660px]"
    >
      <div
        aria-hidden="true"
        className="wave-cutout absolute inset-0 isolate [--wave-h:42px] md:[--wave-h:154px]"
      >
        <div className="absolute inset-0 bg-navy" />
        <div className="texture-fill absolute inset-0 opacity-[0.35] mix-blend-overlay" />
      </div>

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
