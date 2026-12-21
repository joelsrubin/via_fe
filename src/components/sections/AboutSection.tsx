import { NoiseEffect } from "@/components/NoiseEffect";

type AboutSectionProps = {
  heading: string;
  body: string;
};

/**
 * About
 * Desktop (1440): 736 high; 700-wide text block centered both axes; textured
 *   About base with 60% Overlay fill and a separate noise effect.
 * Mobile (390): 448 min height, 28 side insets (334 text width),
 *   20 heading → copy. Heading and copy are centered both axes; 95% blue fill
 *   with 60% Overlay texture on both the upper wave and body.
 * The background layers extend 42px / 154px above the section so the About
 * background shows through the hero's transparent wave cutout.
 */
export function AboutSection({ heading, body }: AboutSectionProps) {
  return (
    <section aria-labelledby="about-heading" className="relative text-dark">
      <div
        aria-hidden="true"
        className="about-wave-mask pointer-events-none absolute inset-x-0 -top-[42px] bottom-0 isolate z-20 md:-top-[154px]"
      >
        <div className="absolute inset-0 bg-navy" />
        <div className="absolute inset-0 bg-about-wave/95 md:bg-about" />
        <div className="texture-fill absolute inset-0 opacity-[0.6] mix-blend-overlay" />
      </div>
      <NoiseEffect className="about-wave-mask inset-x-0 -top-[154px] bottom-0 z-[21] hidden md:block" />

      <div className="relative z-30 mx-auto flex min-h-[448px] w-full max-w-[700px] flex-col items-center justify-center px-7 py-16 text-center md:min-h-[736px] md:px-0">
        <h2
          id="about-heading"
          className="font-display text-[30px] leading-[1.05] tracking-[-0.01em] md:text-[36px] uppercase"
        >
          {heading}
        </h2>
        <p className="mt-5 max-w-[334px] text-[17px] leading-[26px] md:mt-6 md:max-w-[640px] md:text-[18px]">
          {body}
        </p>
      </div>
    </section>
  );
}
