type SelectClientsProps = {
  heading: string;
  names: readonly string[];
  cta: {
    label: string;
    href: string;
  };
};

/**
 * Select Clients
 * Desktop (1440): 140 top / 80 bottom padding; left edge aligns with Services
 *   at x=260; 24 heading → list; 60 list end → CTA.
 * Mobile (390): 100 top / 40 bottom padding; 24 side insets;
 *   20 heading → list; 60 list end → CTA.
 */
export function SelectClients({ heading, names, cta }: SelectClientsProps) {
  return (
    <section aria-labelledby="clients-heading" className="bg-navy text-light">
      <div className="mx-auto w-full max-w-[920px] px-6 pt-[100px] pb-10 md:px-0 md:pt-[140px] md:pb-20">
        <h2
          id="clients-heading"
          className="font-display text-[34px] leading-[1.05] tracking-[-0.01em] md:text-[52px]"
        >
          {heading}
        </h2>

        <ul className="mt-5 flex flex-col gap-x-6 md:mt-6 md:grid-cols-3 md:gap-x-8">
          {names.map((name, index) => (
            <li
              key={`${name}-${index}`}
              className="flex h-12 items-center font-display text-[26px] leading-none md:h-[68px] md:text-[36px]"
            >
              {name}
            </li>
          ))}
        </ul>

        <a
          href={cta.href}
          className="mt-[60px] inline-flex h-12 items-center gap-2 rounded-full bg-orange px-7 text-[15px] text-dark transition-colors hover:bg-orange-hover active:bg-orange-hover md:h-[52px]"
        >
          {cta.label}
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}
