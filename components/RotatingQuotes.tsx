"use client";

import { useState, useRef } from "react";

const QUOTES = [
  "Perspicacious means seeing what others miss — that’s your edge as a creator.",
  "Your content is your voice. Perspicacious creators let the world hear it.",
  "The algorithm isn’t your enemy. Learn it, and it becomes your employee.",
  "You don’t need permission to start. You need a system.",
  "Post. Learn. Repeat. That’s the whole secret.",
  "Creators aren’t born — they’re built one video at a time.",
  "Be perspicacious: study the feed before you feed it.",
];

export default function RotatingQuotes() {
  const [manualIndex, setManualIndex] = useState<number | null>(null);
  const touchStartX = useRef(0);

  function handleTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.touches[0].clientX;
  }

  function handleTouchEnd(e: React.TouchEvent) {
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(diff) < 50) return; // ignore small taps

    setManualIndex((prev) => {
      const current = prev ?? 0;
      if (diff < 0) {
        // swiped left → next
        return (current + 1) % QUOTES.length;
      } else {
        // swiped right → prev
        return (current - 1 + QUOTES.length) % QUOTES.length;
      }
    });
  }

  return (
    <div
      className="rounded-3xl border border-white/10 bg-white/[0.03] px-6 py-10 md:py-14 text-center overflow-hidden select-none"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <p className="text-xs uppercase tracking-[0.3em] text-brand-2/80 mb-4 font-semibold">
        THE Perspicacious 
      </p>

      {manualIndex === null ? (
        // Auto-rotating CSS carousel (rock solid on mobile)
        <div className="quote-carousel">
          {QUOTES.map((q) => (
            <blockquote
              key={q}
              className="quote-slide text-lg sm:text-xl md:text-2xl font-medium leading-relaxed max-w-2xl mx-auto"
            >
              “{q}”
            </blockquote>
          ))}
        </div>
      ) : (
        // Manual swipe mode — user is in control
        <div className="min-h-[80px] sm:min-h-[60px] flex items-center justify-center px-4">
          <blockquote className="text-lg sm:text-xl md:text-2xl font-medium leading-relaxed max-w-2xl mx-auto transition-opacity duration-300">
            “{QUOTES[manualIndex]}”
          </blockquote>
        </div>
      )}

      <div className="mt-6 flex justify-center gap-2">
        {QUOTES.map((_, idx) => (
          <button
            key={idx}
            aria-label={`Go to quote ${idx + 1}`}
            onClick={() => setManualIndex(idx)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              idx === manualIndex
                ? "w-6 bg-brand-2"
                : "w-1.5 bg-white/20 hover:bg-white/40"
            }`}
          />
        ))}
      </div>

      <p className="mt-4 text-[10px] uppercase tracking-widest text-white/30">
        Swipe or tap dots
      </p>
    </div>
  );
}