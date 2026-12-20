import Image from "next/image";

import { SocialIcon } from "@/components/icons";
import type { SocialLinkContent } from "@/content/home";

type FooterSectionProps = {
  socials: readonly SocialLinkContent[];
};

/**
 * Footer
 * Desktop (1440): 40 padding; icons right aligned in a 119 × 42 group with
 *   10 gap; no wordmark. Navy base with 30% Normal texture.
 * Mobile (390): 20 padding; small wordmark on left, icons on right;
 *   three 38 × 38 icon boxes with 4 gaps; 87 high.
 */
export function FooterSection({ socials }: FooterSectionProps) {
  return (
    <footer className="relative isolate bg-navy text-cream">
      <div
        aria-hidden="true"
        className="texture-fill pointer-events-none absolute inset-0 opacity-30"
      />

      <div className="relative mx-auto w-full max-w-[920px] px-5">
        <div className="flex min-h-[87px] items-center justify-between md:min-h-0 md:justify-end md:py-10">
          <Image
            src="/logo.svg"
            alt="Via"
            width={255}
            height={152}
            className="h-[47px] w-[79px] md:hidden"
          />

          <div className="flex items-center gap-1 md:gap-[10px]">
            {socials.map((social) => (
              <a
                key={social.id}
                href={social.href}
                aria-label={social.label}
                target={social.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  social.href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                className="flex h-[42px] w-[42px] items-center justify-center  text-cream transition-colors hover:border-client-hover hover:text-client-hover focus-visible:border-client-hover focus-visible:text-client-hover md:h-[42px] md:w-[42px] md:rounded-none md:border-0"
              >
                <SocialIcon
                  name={social.icon}
                  className="h-[36px] w-[36px] md:h-[42px] md:w-[42px]"
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
