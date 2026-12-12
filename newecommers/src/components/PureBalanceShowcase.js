"use client";

import { useState } from "react";

export default function PureBalanceShowcase() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section className="w-full max-w-[1920px] mx-auto bg-[#E5C7AF] pt-[min(8vw,154px)]">
      <div className="w-[88%] md:w-[min(68.125vw,1308px)] mx-auto">
        <div className="relative w-full aspect-[1672/941] overflow-hidden bg-[#E5C7AF]">
          {isPlaying ? (
            <video
              controls
              autoPlay
              playsInline
              preload="auto"
              poster="/images/pure-balance/video-thumbnail.webp"
              className="w-full h-full object-cover block"
            >
              <source
                src="/images/pure-balance/group-product-horizontal.mov"
                type="video/mp4"
              />
              <source src="/images/pure-balance/group-product-horizontal.mov" />
              Your browser does not support the video tag.
            </video>
          ) : (
            <button
              type="button"
              onClick={() => setIsPlaying(true)}
              aria-label="Play Pure Balance product showcase video"
              className="group relative block w-full h-full cursor-pointer focus:outline-none"
            >
              <img
                src="/images/pure-balance/video-thumbnail.webp"
                alt="Pure Balance Cleansing Collection video thumbnail"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover block select-none transition-transform duration-300 group-hover:scale-[1.01]"
              />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
