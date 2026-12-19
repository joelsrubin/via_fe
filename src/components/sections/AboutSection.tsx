type AboutSectionProps = {
  heading: string;
  body: string;
};

/**
 * About
 * Desktop (1440): starts near y=632, 736 high; 700-wide text block centered,
 *   300 from section top, 24 heading → copy.
 * Mobile (390): 100 top / 140 bottom padding, 28 side insets (334 text width),
 *   20 heading → copy. Heading and copy are centered.
 */
export function AboutSection({ heading, body }: AboutSectionProps) {
  return (
    <section
      aria-labelledby="about-heading"
      className="relative bg-about-wave/95 text-dark md:bg-about"
    >
      {/* Grain sits over the desktop About background only. */}
      <div
        aria-hidden="true"
        className="about-grain pointer-events-none absolute inset-0 hidden md:block"
      />

      <div className="relative mx-auto flex w-full max-w-[700px] flex-col items-center px-7 pt-[100px] pb-[140px] text-center md:h-[736px] md:px-0 md:pt-[300px] md:pb-0">
        <h2
          id="about-heading"
          className="font-display text-[30px] leading-[1.05] tracking-[-0.01em] md:text-[52px]"
        >
          {heading}
        </h2>
        <p className="mt-5 max-w-[334px] text-[17px] leading-[26px] text-muted md:mt-6 md:max-w-[640px] md:text-[21px] md:leading-[34px]">
          {body}
        </p>
      </div>
    </section>
  );
}
