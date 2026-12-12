"use client";

import { useState } from "react";
import Link from "next/link";
import { PURE_BALANCE_PRODUCTS } from "@/data/pureBalanceData";
import { SCIENCE_CARDS } from "@/data/homeData";
import { useCart } from "@/context/CartContext";

const PURE_BALANCE_REELS = SCIENCE_CARDS.slice(0, 3);

export default function PureBalanceStepsAndProducts() {
  const { addToCart } = useCart();
  const [addedId, setAddedId] = useState(null);
  const [activeReel, setActiveReel] = useState(null);

  const handleQuickAdd = (product) => {
    addToCart(product);
    setAddedId(product.id);
    setTimeout(() => {
      setAddedId((prev) => (prev === product.id ? null : prev));
    }, 1100);
  };

  return (
    <section className="w-full max-w-[1920px] mx-auto bg-[#E5C7AF] pt-[min(8.07vw,155px)]">
      {/* Two-Step Skincare Cleansing Routine */}
      <div className="px-4 md:pl-[min(4.11vw,79px)] md:pr-[min(3.125vw,60px)]">
        <div className="w-full overflow-hidden">
          <img
            src="/images/pure-balance/two-step-routine.webp"
            alt="Two-Step Skincare Cleansing Routine: Step 1 Cleansing Oil and Step 2 Facial Wash"
            loading="lazy"
            decoding="async"
            className="w-full h-auto block select-none"
          />
        </div>
      </div>

      {/* 4 Product Cards Grid */}
      <div className="mt-[min(11.25vw,216px)] px-4 md:pl-[min(6.4vw,123px)] md:pr-[min(3.7vw,71px)]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-[min(1.98vw,38px)]">
          {PURE_BALANCE_PRODUCTS.map((product) => {
            const isAdded = addedId === product.id;

            return (
              <div
                key={product.id}
                className="group bg-white rounded-[min(0.625vw,12px)] shadow-[0_3px_10px_rgba(0,0,0,0.08)] border border-[#E0E0E0] p-[min(0.94vw,18px)] flex flex-col"
              >
                {/* Product Image Frame */}
                <Link
                  href="/product"
                  className="relative block w-full aspect-[364/350] border border-[#E8E8E8] rounded-[min(0.42vw,8px)] bg-white overflow-hidden"
                >
                  <div className="absolute inset-0 flex items-center justify-center">
                    <img
                      src={product.image}
                      alt={`${product.range} ${product.title.replace("\n", " ")}`}
                      loading="lazy"
                      decoding="async"
                      className={`${product.imageClass} transition-transform duration-300 group-hover:scale-105`}
                    />
                  </div>
                </Link>

                {/* Product Details */}
                <div className="mt-[min(1.15vw,22px)] flex items-start justify-between gap-2 px-[min(0.2vw,4px)]">
                  <Link href="/product" className="block">
                    <p className="text-[13px] md:text-[min(0.94vw,18px)] text-[#5A626A] font-medium leading-tight">
                      {product.range}
                    </p>
                    <h3 className="text-[16px] md:text-[min(1.2vw,23px)] text-[#3F464D] font-medium leading-[1.22] mt-[min(0.2vw,4px)] whitespace-pre-line">
                      {product.title}
                    </h3>
                  </Link>
                  <span className="text-[16px] md:text-[min(1.25vw,24px)] text-[#5A626A] font-medium leading-tight shrink-0">
                    ${product.price}
                  </span>
                </div>

                {/* Quick Add Pill Button */}
                <div className="mt-auto pt-[min(1.56vw,30px)] pb-[min(0.25vw,5px)] px-[min(0.2vw,4px)]">
                  <button
                    type="button"
                    onClick={() => handleQuickAdd(product)}
                    className={`inline-flex items-center justify-center border rounded-full px-[min(1.04vw,20px)] py-[min(0.36vw,7px)] text-[11px] md:text-[min(0.68vw,13px)] font-medium tracking-[0.04em] uppercase transition-colors ${
                      isAdded
                        ? "bg-[#4E5761] text-white border-[#4E5761]"
                        : "bg-white text-[#5A626A] border-[#C6C6C6] hover:bg-[#4E5761] hover:text-white hover:border-[#4E5761]"
                    }`}
                  >
                    {isAdded ? "ADDED" : "+ QUICK ADD"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Banner: Real People. Real Results + 3 Reels */}
      <div className="mt-[min(8vw,154px)] relative w-full">
        <div className="relative w-full aspect-[16210/7954] overflow-hidden">
          <img
            src="/images/pure-balance/bottom-banner.webp"
            alt="Real People. Real Results — Pure Balance Collection"
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover block select-none"
          />
        </div>

        <div className="px-4 py-6 md:p-0 md:absolute md:left-[5.5%] md:top-[28%] md:w-[59.5%] md:h-[63%] grid grid-cols-3 gap-3 md:gap-[min(1.5vw,28px)] z-10">
          {PURE_BALANCE_REELS.map((reel) => (
            <button
              key={reel.id}
              type="button"
              onClick={() => setActiveReel(reel)}
              className="group relative w-full aspect-[701/1244] md:aspect-auto md:h-full overflow-hidden rounded-[min(0.625vw,12px)] shadow-[0_6px_20px_rgba(0,0,0,0.12)] text-left focus:outline-none"
            >
              <img
                src={reel.image}
                alt={reel.caption}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </button>
          ))}
        </div>
      </div>

      {activeReel && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          onClick={() => setActiveReel(null)}
        >
          <div
            className="relative bg-white rounded-2xl max-w-sm w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveReel(null)}
              aria-label="Close reel preview"
              className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-black/60 text-white flex items-center justify-center text-lg hover:bg-black"
            >
              &times;
            </button>
            <img
              src={activeReel.image}
              alt={activeReel.caption}
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      )}
    </section>
  );
}
