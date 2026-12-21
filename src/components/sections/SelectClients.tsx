import type { ClientContent } from "@/content/home";
import Image from "next/image";
type SelectClientsProps = {
  heading: string;
  clients: readonly ClientContent[];
  cta: {
    label: string;
    href: string;
  };
};

function isExternalHref(href: string): boolean {
  return href.startsWith("http://") || href.startsWith("https://");
}

/**
 * Select Clients
 * Desktop (1440): 140 top / 80 bottom padding; left edge aligns with Services
 *   at x=260; 24 heading → list; 60 list end → CTA.
 * Mobile (390): 100 top / 40 bottom padding; 24 side insets;
 *   20 heading → list; 60 list end → CTA.
 * Background uses navy with 40% Normal texture.
 *
 * On desktop the section fills the viewport (minus the 122px footer) at the
 * bottom of the page. That ensures that at max scroll the Services lower wave
 * has fully cleared the sticky wordmark, which then sits entirely on the navy
 * Clients background instead of being bisected by the wave edge.
 */
export function SelectClients({ heading, clients, cta }: SelectClientsProps) {
  return (
    <section
      aria-labelledby="clients-heading"
      className="relative isolate z-[90] bg-navy text-light md:min-h-[calc(100svh-250px)]"
    >
      <div
        aria-hidden="true"
        className="texture-fill pointer-events-none absolute inset-0 opacity-40"
      />

      <div className="relative mx-auto w-full max-w-[920px] px-6 pt-[100px] pb-10 md:px-32 md:pt-[140px] md:pb-20">
        <h2
          id="clients-heading"
          className="font-display text-[34px] leading-[1.05] tracking-[-0.01em] md:text-[36px] uppercase"
        >
          {heading}
        </h2>

        <ul className="mt-5 flex flex-col gap-y-2 md:mt-4">
          {clients.map((client) => (
            <li key={client.id} className="flex items-center">
              {client.href ? (
                <a
                  href={client.href}
                  target={isExternalHref(client.href) ? "_blank" : undefined}
                  rel={
                    isExternalHref(client.href)
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="inline-flex items-center font-display text-[18px] leading-none transition-colors focus-visible:text-client-hover md:hover:text-client-hover hover:underline"
                >
                  {client.text}
                </a>
              ) : (
                <span className="inline-flex items-center px-2 py-2 font-display text-[18px] leading-none">
                  {client.text}
                </span>
              )}
            </li>
          ))}
        </ul>

        <a
          href={cta.href}
          className="w-full md:w-auto mt-[60px] inline-flex h-12 items-center justify-center whitespace-nowrap text-center md:justify-start md:text-left gap-2 rounded-full bg-orange px-7 text-[16px] font-medium text-black md:text-white uppercase transition-colors hover:bg-orange-hover active:bg-orange-hover md:h-[52px]"
        >
          {cta.label}
          <Image
            className="invert shrink-0 md:invert-0"
            src="/arrow.svg"
            alt="Arrow Right"
            width={20}
            height={20}
          />
        </a>
      </div>
    </section>
  );
}
