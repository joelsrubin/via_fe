"use client";

import { useState } from "react";

import { Wave } from "@/components/Wave";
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
 * Mobile (390): 80 top padding; 24 side insets (342 content width);
 *   20 heading → intro; 80 → accordion; 48 between rows; 100 → ≈52 divider.
 */
export function Services({ heading, intro, items }: ServicesProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section aria-labelledby="services-heading" className="bg-cream text-dark">
      <div className="mx-auto w-full max-w-[920px] px-6 pt-20 md:px-0 md:pt-[180px]">
        <div className="max-w-[700px]">
          <h2
            id="services-heading"
            className="font-display text-[34px] leading-[1.05] tracking-[-0.01em] md:text-[52px]"
          >
            {heading}
          </h2>
          <p className="mt-5 text-[17px] leading-[26px] text-muted md:mt-6 md:text-[21px] md:leading-[34px]">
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
                <h3 className="font-display text-[24px] leading-none md:text-[30px]">
                  <button
                    type="button"
                    id={triggerId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="group flex w-full cursor-pointer items-center justify-start gap-4 text-left"
                  >
                    <span>{item.title}</span>
                    <svg
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      className={[
                        "h-5 w-5 shrink-0 transition-transform duration-300 ease-out md:h-6 md:w-6",
                        isOpen
                          ? "rotate-45 text-orange"
                          : "text-muted group-hover:text-orange",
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

      <Wave
        tone="navy"
        className="mt-[100px] h-[52px] w-full md:mt-40 md:h-[154px]"
      />
    </section>
  );
}
