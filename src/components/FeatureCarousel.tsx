import { useState } from "react";
import type { KeyboardEvent } from "react";

export interface FeatureSlide {
  text: string;
  img?: string; // mobile screenshot; a placeholder frame shows when missing
  alt?: string;
}

interface FeatureCarouselProps {
  slides: FeatureSlide[];
  label?: string;
}

const pad = (n: number) => String(n).padStart(2, "0");

function Chevron({ dir }: { dir: "left" | "right" }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points={dir === "left" ? "15 18 9 12 15 6" : "9 18 15 12 9 6"} />
    </svg>
  );
}

/**
 * One feature at a time: explanation card on the left, phone screenshot on the right.
 * Below 768px the screenshot stacks above the explanation. Wraps around at either end.
 */
export default function FeatureCarousel({ slides, label = "Features" }: FeatureCarouselProps) {
  const [i, setI] = useState(0);
  if (slides.length === 0) return null;
  const go = (d: number) => setI((cur) => (cur + d + slides.length) % slides.length);
  const slide = slides[i];

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
    if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
  };

  const btn =
    "w-11 h-11 inline-flex items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 " +
    "hover:border-gray-300 hover:text-gray-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500";

  return (
    <div
      className="not-prose my-8 rounded-xl border border-gray-100 bg-gray-50 p-5 md:p-6"
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onKeyDown={onKey}
    >
      <div className="flex flex-col-reverse md:grid md:grid-cols-[minmax(0,1fr)_240px] gap-6 md:gap-8 md:items-center">
        {/* Explanation card */}
        <div className="flex flex-col gap-5">
          <div className="rounded-xl border border-gray-100 bg-white p-5 flex flex-col gap-3" aria-live="polite">
            <span className="text-xs font-semibold uppercase tracking-[0.1em] text-gray-500 tabular-nums">
              {pad(i + 1)} / {pad(slides.length)}
            </span>
            <p className="m-0 text-[17px] md:text-lg leading-[1.5] text-gray-900">{slide.text}</p>
          </div>
          <div className="flex items-center gap-3">
            <button type="button" className={btn} onClick={() => go(-1)} aria-label="Previous feature">
              <Chevron dir="left" />
            </button>
            <button type="button" className={btn} onClick={() => go(1)} aria-label="Next feature">
              <Chevron dir="right" />
            </button>
            <span className="flex gap-1.5 ml-2" aria-hidden="true">
              {slides.map((_, d) => (
                <span key={d} className={`h-1.5 rounded-full transition-all ${d === i ? "w-5 bg-accent-600" : "w-1.5 bg-gray-300"}`} />
              ))}
            </span>
          </div>
        </div>

        {/* Screenshot */}
        <div className="h-[340px] md:h-[420px] flex items-center justify-center">
          {slide.img ? (
            <img
              key={slide.img}
              src={slide.img}
              alt={slide.alt ?? ""}
              className="max-h-full max-w-full w-auto rounded-[10px]"
            />
          ) : (
            <div className="h-full aspect-[9/19] rounded-[18px] border-2 border-dashed border-gray-200 bg-white flex items-center justify-center p-4">
              <span className="text-xs text-gray-400 text-center">Screenshot to come</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
