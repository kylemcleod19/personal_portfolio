import { useState } from "react";
import type { KeyboardEvent } from "react";

export interface FeatureSlide {
  text: string;
  title?: string; // short feature name shown above the text
  img?: string; // screenshot; a placeholder frame shows when missing
  alt?: string;
}

interface FeatureCarouselProps {
  slides: FeatureSlide[];
  label?: string;
  frame?: "phone" | "desktop"; // phone: screenshot beside the card; desktop: wide screenshot above it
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
 * One feature at a time with an explanation card and a screenshot. Wraps around at either end.
 * phone frame: card left, phone screenshot right; below 768px the screenshot stacks above the card.
 * desktop frame: screenshot left, caption and controls in a narrow column right; below 768px the caption stacks under it.
 */
export default function FeatureCarousel({ slides, label = "Features", frame = "phone" }: FeatureCarouselProps) {
  const [i, setI] = useState(0);
  if (slides.length === 0) return null;
  const go = (d: number) => setI((cur) => (cur + d + slides.length) % slides.length);
  const slide = slides[i];
  const desktop = frame === "desktop";

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
    if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
  };

  const btnLook =
    "w-11 h-11 shrink-0 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 " +
    "hover:border-gray-300 hover:text-gray-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500";
  const btn = `inline-flex ${btnLook}`;

  const prev = (cls: string) => (
    <button type="button" className={cls} onClick={() => go(-1)} aria-label="Previous feature">
      <Chevron dir="left" />
    </button>
  );
  const next = (cls: string) => (
    <button type="button" className={cls} onClick={() => go(1)} aria-label="Next feature">
      <Chevron dir="right" />
    </button>
  );
  const dots = (
    <span className="flex gap-1.5" aria-hidden="true">
      {slides.map((_, d) => (
        <span key={d} className={`h-1.5 rounded-full transition-all ${d === i ? "w-5 bg-accent-600" : "w-1.5 bg-gray-300"}`} />
      ))}
    </span>
  );

  const card = (
    <div className="flex-1 rounded-xl border border-gray-100 bg-white p-5 flex flex-col gap-2" aria-live="polite">
      <span className="text-xs font-semibold uppercase tracking-[0.1em] text-gray-500 tabular-nums">
        {pad(i + 1)} / {pad(slides.length)}
      </span>
      {slide.title && <span className="block text-lg md:text-xl font-semibold tracking-tight text-gray-900">{slide.title}</span>}
      <span className={`block leading-[1.5] ${slide.title ? "text-base text-gray-700" : "text-[17px] md:text-lg text-gray-900"}`}>{slide.text}</span>
    </div>
  );

  const controls = (
    <div className="flex items-center gap-3 shrink-0">
      {prev(btn)}
      {next(btn)}
      <span className="ml-2">{dots}</span>
    </div>
  );

  const placeholder = (shape: string) => (
    <div className={`${shape} border-2 border-dashed border-gray-200 bg-white flex items-center justify-center p-4`}>
      <span className="text-xs text-gray-400 text-center">Screenshot to come</span>
    </div>
  );

  return (
    <div
      className="not-prose my-8 rounded-xl border border-gray-100 bg-gray-50 p-5 md:p-6"
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onKeyDown={onKey}
    >
      {desktop ? (
        /* Screenshot left, caption and controls right, so the caption stays on screen at laptop heights.
           Below 768px the caption stacks under the screenshot. */
        <div className="flex flex-col md:grid md:grid-cols-[minmax(0,1fr)_216px] gap-5 md:gap-6 md:items-center">
          <div className="w-full aspect-[3/2] rounded-xl border border-gray-100 bg-white overflow-hidden flex items-center justify-center">
            {slide.img ? (
              <img key={slide.img} src={slide.img} alt={slide.alt ?? ""} className="w-full h-full object-contain" />
            ) : (
              placeholder("w-full h-full rounded-xl")
            )}
          </div>
          <div className="flex flex-col gap-2" aria-live="polite">
            <span className="text-xs font-semibold uppercase tracking-[0.1em] text-gray-500 tabular-nums">
              {pad(i + 1)} / {pad(slides.length)}
            </span>
            {slide.title && <span className="block text-lg md:text-xl font-semibold tracking-tight text-gray-900">{slide.title}</span>}
            <span className={`block leading-[1.55] ${slide.title ? "text-[15px] text-gray-700" : "text-base text-gray-900"}`}>{slide.text}</span>
            <div className="mt-3">{controls}</div>
          </div>
        </div>
      ) : (
        <div className="flex flex-col-reverse md:grid md:grid-cols-[minmax(0,1fr)_240px] gap-6 md:gap-8 md:items-center">
          <div className="flex flex-col gap-5">
            {card}
            {controls}
          </div>
          <div className="h-[340px] md:h-[420px] flex items-center justify-center">
            {slide.img ? (
              <img key={slide.img} src={slide.img} alt={slide.alt ?? ""} className="max-h-full max-w-full w-auto rounded-[10px]" />
            ) : (
              placeholder("h-full aspect-[9/19] rounded-[18px]")
            )}
          </div>
        </div>
      )}
    </div>
  );
}
