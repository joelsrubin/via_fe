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
 */
export function SelectClients({ heading, clients, cta }: SelectClientsProps) {
  return (
    <section
      aria-labelledby="clients-heading"
      className="relative isolate bg-navy text-light"
    >
      <div
        aria-hidden="true"
        className="texture-fill pointer-events-none absolute inset-0 opacity-40"
      />

      <div className="relative mx-auto w-full max-w-[920px] px-6 pt-[100px] pb-10 md:px-6 md:pt-[140px] md:pb-20 lg:px-0">
        <h2
          id="clients-heading"
          className="font-display text-[34px] leading-[1.05] tracking-[-0.01em] md:text-[52px] uppercase"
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
                  className="inline-flex items-center px-2 py-2 font-display text-[18px] leading-none transition-colors focus-visible:text-client-hover md:hover:text-client-hover"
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
          className="mt-[60px] inline-flex h-12 items-center gap-2 rounded-full bg-orange px-7 text-[15px] text-white uppercase transition-colors hover:bg-orange-hover active:bg-orange-hover md:h-[52px]"
        >
          {cta.label}
          <Image src="/arrow.svg" alt="Arrow Right" width={20} height={20} />
        </a>
      </div>
    </section>
  );
}
