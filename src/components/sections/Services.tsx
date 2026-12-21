"use client";

import { useState } from "react";

import { NoiseEffect } from "@/components/NoiseEffect";
import type { ServiceItemContent } from "@/content/home";

type ServicesProps = {
  heading: string;
  intro: string;
  items: readonly ServiceItemContent[];
};

/**
 * Services
 * Desktop (1440): content starts 180 below section top; 920 centered content
 *   area (260 side inset); intro max 700; 24 heading → intro; 80 intro →
 *   accordion; 48 between rows; 160 after last row before ≈154 wave divider.
 *   Cream body + 30% Normal texture and separate texture effect; the lower
 *   wave is a fixed-height navy fill with 30% Normal texture.
 * Mobile (390): 80 top padding; 24 side insets (342 content width);
 *   20 heading → intro; 80 → accordion; 48 between rows; 100 → ≈52 divider.
 *   Cream body + 30% Normal texture and separate texture effect; the lower
 *   wave is a fixed-height cream edge over the navy fill.
 */
export function Services({ heading, intro, items }: ServicesProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section
      aria-labelledby="services-heading"
      className="relative text-dark"
    >
      {/* Continuous cream body: 30% Normal texture + separate texture effect. */}
      <div aria-hidden="true" className="absolute inset-0 isolate z-[50]">
        <div className="absolute inset-0 bg-cream" />
        <div className="texture-fill absolute inset-0 opacity-30" />
        <NoiseEffect className="inset-0" />
      </div>

      {/* Lower wave: fixed-height navy fill + 30% Normal texture. */}
      <div
        aria-hidden="true"
        className="wave-shape absolute inset-x-0 bottom-0 z-[70] h-[52px] md:h-[154px]"
      >
        <div className="absolute inset-0 bg-navy" />
        <div className="texture-fill absolute inset-0 opacity-30" />
      </div>

      <div className="relative z-[80] mx-auto w-full max-w-[920px] px-6 pt-20 md:px-32 md:pt-[180px]">
        <div className="max-w-[700px]">
          <h2
            id="services-heading"
            className="font-display text-[34px] leading-[1.05] tracking-[-0.01em] md:text-[36px] uppercase"
          >
            {heading}
          </h2>
          <p className="mt-5 text-[17px] leading-[26px] md:mt-6 md:text-[18px]">
            {intro}
          </p>
        </div>

        <ul className="mt-20 flex flex-col gap-12">
          {items.map((item) => {
            const isOpen = openId === item.id;
            const triggerId = `service-trigger-${item.id}`;
            const panelId = `service-panel-${item.id}`;

            return (
              <li key={item.id}>
                <h3 className="font-display text-[24px] leading-none md:text-[28px]">
                  <button
                    type="button"
                    id={triggerId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="group flex w-full cursor-pointer items-center justify-between gap-4 text-left md:justify-start"
                  >
                    <span className="uppercase text-[28px]">{item.title}</span>
                    <svg
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      className={[
                        "h-5 w-5 shrink-0 transition-transform duration-300 ease-out md:h-6 md:w-6",
                        isOpen ? "rotate-45 " : "text-muted ",
                      ].join(" ")}
                      fill="none"
                    >
                      <path
                        d="M12 4v16M4 12h16"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </button>
                </h3>

                <div
                  aria-hidden="true"
                  className={[
                    "h-px w-full origin-left bg-line transition-transform",
                    isOpen
                      ? "scale-x-100 duration-[600ms] ease-[cubic-bezier(0.4,1.48,0.75,1)]"
                      : "scale-x-0 duration-300 ease-out",
                  ].join(" ")}
                />

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  aria-hidden={!isOpen}
                  inert={!isOpen}
                  className={[
                    "grid transition-[grid-template-rows] duration-300 ease-out",
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                  ].join(" ")}
                >
                  <div className="min-h-0 overflow-hidden">
                    <ul className="flex flex-col items-end gap-2 pt-4 pb-1 text-right text-[16px] leading-[26px] text-muted md:pt-5 md:text-[18px] md:leading-[30px]">
                      {item.skills.map((skill, index) => (
                        <li key={`${skill}-${index}`}>{skill}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Spacer for the wave band. */}
      <div
        aria-hidden="true"
        className="mt-[100px] h-[52px] md:mt-40 md:h-[154px]"
      />
    </section>
  );
}
