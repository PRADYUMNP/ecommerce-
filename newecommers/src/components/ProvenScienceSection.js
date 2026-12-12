"use client";

import { useState } from "react";
import { SCIENCE_CARDS } from "@/data/homeData";

export default function ProvenScienceSection() {
  const [offset, setOffset] = useState(0);
  const [activeCard, setActiveCard] = useState(null);

  const orderedCards = [
    ...SCIENCE_CARDS.slice(offset),
    ...SCIENCE_CARDS.slice(0, offset),
  ];

  const handleNext = () => {
    setOffset((prev) => (prev + 1) % SCIENCE_CARDS.length);
  };

  return (
    <section
      id="proven-science"
      className="w-full max-w-[1920px] mx-auto bg-[#EBEBEB] pb-[min(7.8vw,150px)]"
    >
      <h2 className="text-center text-[#4E5761] font-semibold uppercase tracking-[0.015em] text-[26px] sm:text-[35px] leading-[1.15] mb-[min(2.7vw,52px)] px-4">
        PROVEN SCIENCE. TESTED RESULTS.
      </h2>

      <div className="px-4 md:pl-[min(4.22vw,81px)] md:pr-[min(3.8vw,73px)]">
        <div className="bg-white w-full px-4 py-5 md:pl-[min(4.06vw,78px)] md:pr-[min(1.82vw,35px)] md:py-[min(1.67vw,32px)] flex items-center gap-4 md:gap-[min(1.35vw,26px)]">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-[min(1.4vw,27px)] flex-1">
            {orderedCards.map((card) => (
              <button
                key={card.id}
                type="button"
                onClick={() => setActiveCard(card)}
                className="group relative w-full aspect-[701/1244] overflow-hidden rounded-[min(0.625vw,12px)] text-left focus:outline-none"
              >
                <img
                  src={card.image}
                  alt={card.caption}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next testimonial videos"
            className="hidden sm:inline-flex items-center justify-center shrink-0 w-[38px] h-[38px] md:w-[min(2.7vw,52px)] md:h-[min(2.7vw,52px)] rounded-full border-[1.5px] border-[#4E5761] text-[#4E5761] hover:bg-[#4E5761] hover:text-white transition-colors"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-[46%] h-[46%]"
            >
              <polyline points="9 6 15 12 9 18" />
            </svg>
          </button>
        </div>
      </div>

      {activeCard && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          onClick={() => setActiveCard(null)}
        >
          <div
            className="relative bg-white rounded-2xl max-w-sm w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveCard(null)}
              aria-label="Close preview"
              className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-black/60 text-white flex items-center justify-center text-lg hover:bg-black"
            >
              &times;
            </button>
            <img
              src={activeCard.image}
              alt={activeCard.caption}
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      )}
    </section>
  );
}
