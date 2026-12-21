"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Sticky "via" wordmark (desktop only).
 * Starts inside the hero's lower wave, stays pinned while About/Services
 * scroll, then switches from navy to cream once Select Clients reaches it.
 *
 * In page.tsx it sits directly after <Hero /> inside the same relative
 * wrapper, so the wrapper (and sticky containing block) spans from the top
 * of the hero. The negative margin pulls its flow position up 118px into the
 * hero wave, and the matching bottom margin keeps About at the same Y.
 */
export function StickyWordmark() {
  const [onDark, setOnDark] = useState(false);
  const markRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const clients = document.querySelector<HTMLElement>(
      '[aria-labelledby="clients-heading"]',
    );
    if (!clients) return;
    const wave = document.querySelector<HTMLElement>(".wave-shape");

    let frame = 0;
    const update = () => {
      frame = 0;
      const mark = markRef.current;
      const rect = mark?.getBoundingClientRect();
      const centerY = rect ? rect.top + rect.height / 2 : 55;
      const waveRect = wave?.getBoundingClientRect();
      // The navy wave rises above the Clients section, so switch when that
      // wave edge passes the wordmark (using its height near the left edge).
      const darkEdgeY = waveRect
        ? waveRect.top + waveRect.height * 0.23
        : clients.getBoundingClientRect().top;
      setOnDark(darkEdgeY <= centerY);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none sticky top-0 z-[100] hidden h-0 md:-mt-[118px] md:mb-[118px] md:block"
    >
      <div className="w-fit pl-5 pt-4 md:pl-10 md:pt-8">
        <svg
          ref={markRef}
          viewBox="0 0 77 46"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={[
            "block h-[46px] w-[77px] transition-colors duration-300 ease-out",
            onDark ? "text-cream" : "text-navy",
          ].join(" ")}
        >
          <path
            d="M24.24 14.1001H28.38C28.38 14.3401 28.26 15.0001 28.14 15.7801C27.84 17.4601 27.54 18.6001 27.06 20.0401C24.24 28.0801 18.54 36.3001 11.16 45.0601H6.06L2.64 19.2001C2.34 16.6801 1.74 15.6001 1.43051e-06 14.4601L0.0600016 14.1001H11.28L11.22 14.4601C8.7 15.4201 8.1 16.8001 8.46 19.7401L11.28 43.7401C17.34 36.5401 22.38 27.3001 23.82 19.0801C24.06 17.5801 24.24 16.1401 24.24 14.1001ZM38.9456 7.56006C37.0856 7.56006 35.6456 6.06006 35.6456 4.14006C35.6456 2.04006 37.5056 5.57899e-05 39.9056 5.57899e-05C41.7056 5.57899e-05 43.1456 1.44006 43.1456 3.42006C43.1456 5.52006 41.2856 7.56006 38.9456 7.56006ZM34.8056 45.4801C31.5656 45.4801 29.7656 42.7801 30.7856 37.1401L33.4256 21.9001C33.8456 19.3201 33.1256 18.0601 31.8656 16.7401L31.9256 16.4401C35.2856 15.9001 37.7456 15.1801 40.4456 13.6201H40.6856L36.2456 38.9401C35.7056 42.0001 36.5456 42.9601 37.9856 42.9601C39.0656 42.9601 40.1456 42.3001 41.1056 40.8001H41.1656L41.2856 40.9801C39.5456 44.1601 37.6256 45.4801 34.8056 45.4801ZM76.0744 40.8601H76.1344L76.2544 40.9801C74.5744 44.1001 72.6544 45.5401 69.8944 45.5401C66.6544 45.5401 64.8544 43.0801 65.6344 38.4001L66.5344 33.6001C62.8144 40.5001 58.0744 45.4801 52.8544 45.4801C47.6944 45.4801 44.8744 41.7001 44.8744 35.4601C44.8744 24.0601 53.3344 12.9601 63.5944 12.9601C66.2944 12.9601 69.0544 13.9201 70.7344 16.2001L75.5944 13.8601H75.7744L71.2744 39.5401C70.9144 41.5801 71.1544 43.0201 73.0744 43.0201C74.0944 43.0201 75.1144 42.3601 76.0744 40.8601ZM66.8344 31.7401L69.2344 18.3601C68.9344 15.3601 66.9544 13.8601 64.1344 13.8601C57.2944 13.8601 51.1744 25.9801 51.1744 35.8801C51.1744 40.2001 52.6744 42.3601 55.4344 42.3601C59.3944 42.3601 63.5344 37.9801 66.8344 31.7401Z"
            fill="currentColor"
          />
        </svg>
      </div>
    </div>
  );
}
