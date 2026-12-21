"use client";

import { useEffect, useRef } from "react";

/**
 * Sun
 * Three orange discs that rise out of the horizon lines between sections as
 * the page scrolls down, and sink back behind them when it scrolls up.
 *
 * Horizons are measured from the live page rather than hard-coded:
 *  - left   → the first (leftmost) crest of the hero's lower wave
 *  - center → the About / Services seam
 *  - right  → the Services lower wave at the last viewport third
 *
 * Each disc lives in a window whose bottom edge is its horizon and which
 * clips its overflow, so the disc stays tucked below the wave (or the cream
 * Services body) until the scroll progress lifts it fully above the line.
 * The windows are 10px taller than the discs, so every disc settles 10px
 * clear above its horizon while still hiding behind the wave when tucked.
 */

const HIDDEN_TRAVEL = 150;
const WAVE_VIEWBOX_WIDTH = 1440;
const WAVE_VIEWBOX_HEIGHT = 155;

type WaveSegment = readonly [
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  x3: number,
  y3: number,
];

/**
 * Top edge of the shared wave path (hero cutout + Services lower wave),
 * flattened from the SVG `d` into absolute cubic segments. Values match
 * `.wave-cutout` / `.wave-shape` in globals.css.
 */
const WAVE_TOP: readonly WaveSegment[] = [
  [0, 38.0871, 15.1128, 36.1779, 30.6336, 34.7811, 46.4757, 33.7589],
  [46.4757, 33.7589, 131.12, 28.297, 211.148, 50.1913, 290.914, 75.5331],
  [290.914, 75.5331, 373.712, 101.838, 453.416, 102.716, 537.484, 77.9652],
  [537.484, 77.9652, 590.706, 62.2959, 641.973, 40.699, 694.71, 23.5315],
  [694.71, 23.5315, 772.063, -1.64931, 852.402, -12.8393, 927.833, 21.9405],
  [927.833, 21.9405, 956.992, 35.3848, 984.689, 51.777, 1013.61, 65.7067],
  [1013.61, 65.7067, 1052.08, 84.2383, 1095.4, 92.6444, 1137.56, 97.3726],
  [1137.56, 97.3726, 1209.21, 105.408, 1275.68, 94.0258, 1344.86, 77.554],
  [1344.86, 77.554, 1377.89, 67.2639, 1409.3, 54.3663, 1440, 42.5859],
];

function cubicValue(a: number, b: number, c: number, d: number, t: number) {
  const inverse = 1 - t;
  return (
    inverse * inverse * inverse * a +
    3 * inverse * inverse * t * b +
    3 * inverse * t * t * c +
    t * t * t * d
  );
}

/** y of the wave's top edge for a given x in the 1440 × 155 viewBox. */
function waveTopAt(x: number) {
  const target = Math.min(Math.max(x, 0), WAVE_VIEWBOX_WIDTH);
  const segment =
    WAVE_TOP.find((entry) => target >= entry[0] && target <= entry[6]) ??
    WAVE_TOP[WAVE_TOP.length - 1];

  let low = 0;
  let high = 1;
  for (let step = 0; step < 20; step += 1) {
    const mid = (low + high) / 2;
    const x = cubicValue(segment[0], segment[2], segment[4], segment[6], mid);
    if (x < target) {
      low = mid;
    } else {
      high = mid;
    }
  }

  return cubicValue(
    segment[1],
    segment[3],
    segment[5],
    segment[7],
    (low + high) / 2,
  );
}

/**
 * x of the first (leftmost) crest of the shared wave, i.e. where the path
 * stops rising. The left sun sits on this crest — roughly above the "i" of
 * the sticky wordmark on desktop.
 */
function findFirstCrestX() {
  const step = 0.25;
  let previous = waveTopAt(0);
  for (let x = step; x <= WAVE_VIEWBOX_WIDTH; x += step) {
    const y = waveTopAt(x);
    if (y > previous) return x - step;
    previous = y;
  }
  return 0;
}

const FIRST_CREST_X = findFirstCrestX();

type Horizon = "hero" | "seam" | "services";

type SunConfig = {
  key: string;
  /** Centre as a fraction of the viewport width. */
  left: number;
  /** Which live edge the disc rises out of. */
  horizon: Horizon;
  /** x in the shared 1440 × 155 wave viewBox, for the two wave horizons. */
  waveX?: number;
  /** Texture blend + opacity matching the section the disc sits over. */
  texture: string;
  /** Match the local section's separate noise layer. */
  noiseClassName?: string;
};

const SUNS: readonly SunConfig[] = [
  {
    key: "left",
    left: FIRST_CREST_X / WAVE_VIEWBOX_WIDTH,
    horizon: "hero",
    waveX: FIRST_CREST_X,
    texture: "opacity-[0.35] mix-blend-overlay",
  },
  {
    key: "center",
    left: 1 / 2,
    horizon: "seam",
    texture: "opacity-[0.6] mix-blend-overlay",
    noiseClassName: "hidden md:block",
  },
  {
    key: "right",
    left: 5 / 6,
    horizon: "services",
    waveX: (WAVE_VIEWBOX_WIDTH * 5) / 6,
    texture: "opacity-30",
    noiseClassName: "block",
  },
];

export function Sun() {
  const layerRef = useRef<HTMLDivElement>(null);
  const windowsRef = useRef<Array<HTMLDivElement | null>>([]);
  const discsRef = useRef<Array<HTMLSpanElement | null>>([]);

  useEffect(() => {
    const layer = layerRef.current;
    const hero = document.querySelector<HTMLElement>('section[aria-label="Via"]');
    const about = document.querySelector<HTMLElement>(
      '[aria-labelledby="about-heading"]',
    );
    const services = document.querySelector<HTMLElement>(
      '[aria-labelledby="services-heading"]',
    );
    const heroWave = hero?.querySelector<HTMLElement>(".wave-cutout");
    const servicesWave = services?.querySelector<HTMLElement>(".wave-shape");

    if (!layer || !hero || !about || !services || !heroWave || !servicesWave) {
      return;
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const horizons = [0, 0, 0];
    let frame = 0;

    const render = () => {
      frame = 0;
      const viewportHeight = window.innerHeight;
      const scrollTop = window.scrollY;

      SUNS.forEach((_, index) => {
        const disc = discsRef.current[index];
        if (!disc) return;

        // Start when the horizon enters the bottom of the viewport, but never
        // before the top of the page: the first sun's horizon is already
        // visible on load, and on tall viewports pre-rolling its progress
        // would leave it peeking above the hero wave instead of tucked away.
        // Settle when the horizon reaches the upper fifth of the viewport.
        const start = Math.max(horizons[index] - viewportHeight, 0);
        const finish = Math.max(
          horizons[index] - viewportHeight * 0.2,
          start + 1,
        );
        const raw = reduceMotion.matches
          ? 1
          : (scrollTop - start) / (finish - start);
        const progress = Math.min(Math.max(raw, 0), 1);
        const eased =
          progress < 0.5
            ? 4 * progress ** 3
            : 1 - (-2 * progress + 2) ** 3 / 2;

        disc.style.transform = `translateY(${(1 - eased) * HIDDEN_TRAVEL}px)`;
      });
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(render);
    };

    const measure = () => {
      const scrollTop = window.scrollY;
      const layerRect = layer.getBoundingClientRect();
      const layerTop = layerRect.top + scrollTop;
      const layerWidth = layerRect.width;
      const documentBottom = (element: Element) =>
        element.getBoundingClientRect().bottom + scrollTop;

      const heroWaveHeight =
        parseFloat(getComputedStyle(heroWave).getPropertyValue("--wave-h")) || 0;
      const servicesWaveHeight = servicesWave.getBoundingClientRect().height;

      SUNS.forEach((sun, index) => {
        const windowElement = windowsRef.current[index];
        if (!windowElement) return;

        let horizon = documentBottom(about);
        let angle = 0;

        if (sun.horizon !== "seam" && sun.waveX !== undefined) {
          const isHero = sun.horizon === "hero";
          const waveHeight = isHero ? heroWaveHeight : servicesWaveHeight;
          const sectionBottom = isHero
            ? documentBottom(hero)
            : documentBottom(services);
          const bandTop = sectionBottom - waveHeight;

          horizon =
            bandTop + (waveTopAt(sun.waveX) / WAVE_VIEWBOX_HEIGHT) * waveHeight;

          // Rotate the clip to the wave's local tangent so the flat bottom of
          // the disc follows the curve (the tangent is within ~1px over 48px).
          const slope =
            (waveTopAt(sun.waveX + 1) - waveTopAt(sun.waveX - 1)) / 2;
          const screenSlope =
            slope *
            (waveHeight / WAVE_VIEWBOX_HEIGHT) /
            (layerWidth / WAVE_VIEWBOX_WIDTH);
          angle = (Math.atan(screenSlope) * 180) / Math.PI;
        }

        horizons[index] = horizon;
        windowElement.style.left = `${layerWidth * sun.left}px`;
        windowElement.style.top = `${horizon - layerTop}px`;
        windowElement.style.transform = `translate(-50%, -100%) rotate(${angle}deg)`;
      });

      render();
    };

    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure);
    reduceMotion.addEventListener("change", measure);

    const observer = new ResizeObserver(measure);
    if (layer.parentElement) observer.observe(layer.parentElement);

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
      reduceMotion.removeEventListener("change", measure);
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={layerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20"
    >
      {SUNS.map((sun, index) => (
        <div
          key={sun.key}
          ref={(element) => {
            windowsRef.current[index] = element;
          }}
          // 24px / 48px disc + 10px of track above the horizon.
          className="absolute h-[34px] w-6 origin-bottom overflow-hidden md:h-[58px] md:w-12"
        >
          <span
            ref={(element) => {
              discsRef.current[index] = element;
            }}
            style={{ transform: `translateY(${HIDDEN_TRAVEL}px)` }}
            className="absolute inset-x-0 top-0 isolate block h-6 w-6 overflow-hidden rounded-full bg-orange will-change-transform md:h-12 md:w-12"
          >
            <span
              className={`sun-texture absolute inset-0 ${sun.texture}`}
            />
            {sun.noiseClassName ? (
              <span
                className={`noise-effect absolute inset-0 ${sun.noiseClassName}`}
              />
            ) : null}
          </span>
        </div>
      ))}
    </div>
  );
}
