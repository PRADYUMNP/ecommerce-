"use client";

import { useState } from "react";
import { PRODUCT_DETAIL } from "@/data/productData";
import { useCart } from "@/context/CartContext";

export default function ProductDetailSection() {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);
  const [faqExpanded, setFaqExpanded] = useState(true);
  const [activeIngredient, setActiveIngredient] = useState(null);

  const handleAddToCart = () => {
    addToCart({
      id: PRODUCT_DETAIL.id,
      range: PRODUCT_DETAIL.range,
      title: `${PRODUCT_DETAIL.name}\n${PRODUCT_DETAIL.subtitle}`,
      price: PRODUCT_DETAIL.price,
      image: PRODUCT_DETAIL.image,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <section className="w-full max-w-[1920px] mx-auto bg-white pt-[min(1.6vw,30px)]">
      <div className="flex flex-col md:flex-row items-start">
        {/* Left Column: 4 Stacked Square Visuals (852px at 1920w = 44.375%) */}
        <div className="w-full md:w-[44.375%] shrink-0 space-y-[min(3.5vw,68px)]">
          {/* 1. Product Bottle with Fresh Centella Leaves */}
          <div className="w-full aspect-square bg-white flex items-center justify-center overflow-hidden">
            <img
              src={PRODUCT_DETAIL.galleryImages.hero}
              alt={`${PRODUCT_DETAIL.range} ${PRODUCT_DETAIL.name} ${PRODUCT_DETAIL.subtitle}`}
              fetchPriority="high"
              decoding="sync"
              className="w-[92%] h-[92%] object-contain select-none"
            />
          </div>

          {/* 2. Golden Oil Texture + 100% Proven Results */}
          <div className="relative w-full aspect-square overflow-hidden">
            <img
              src={PRODUCT_DETAIL.galleryImages.proven}
              alt="100% Proven Results - Tested on 100 People"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover select-none"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center pointer-events-none">
              <div className="inline-flex flex-col items-end">
                <p className="text-white font-semibold text-[26px] sm:text-[34px] md:text-[min(3.1vw,60px)] leading-[1.12] drop-shadow-[0_2px_8px_rgba(0,0,0,0.2)]">
                  100% Proven Results
                </p>
                <p className="text-white font-semibold text-[16px] sm:text-[22px] md:text-[min(1.9vw,36px)] leading-[1.2] mt-[min(0.25vw,5px)] drop-shadow-[0_2px_8px_rgba(0,0,0,0.2)]">
                  Tested on 100 People
                </p>
              </div>
            </div>
          </div>

          {/* 3. Bottle in Centella Leaves */}
          <div className="w-full aspect-square overflow-hidden">
            <img
              src={PRODUCT_DETAIL.galleryImages.centella}
              alt="Pure Balance Cleansing Oil in Centella leaves"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover select-none"
            />
          </div>

          {/* 4. Close-up Application + Deeply Purifies Pores */}
          <div className="relative w-full aspect-square overflow-hidden">
            <img
              src={PRODUCT_DETAIL.galleryImages.skin}
              alt="Deeply purifies pores without stripping skin's moisture"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover select-none"
            />
            <div className="absolute left-[min(8.5vw,163px)] bottom-[min(6.4vw,123px)] right-6 pointer-events-none">
              <p className="text-white font-normal text-[20px] sm:text-[28px] md:text-[min(2.25vw,43px)] leading-[1.24] drop-shadow-[0_2px_8px_rgba(0,0,0,0.28)]">
                Deeply purifies pores
                <br />
                without stripping
                <br />
                skin&apos;s moisture.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Product Info + FAQ's + Ingredients */}
        <div className="flex-1 w-full px-6 md:pl-[min(7.1vw,136px)] md:pr-[min(5.2vw,100px)] pt-6 md:pt-[min(3.8vw,73px)]">
          {/* Product Header */}
          <p className="text-[#3E454C] font-normal text-[22px] md:text-[min(2.15vw,41px)] leading-[1.15]">
            {PRODUCT_DETAIL.range}
          </p>
          <h1 className="text-[#3E454C] font-normal text-[32px] md:text-[min(3.05vw,58px)] leading-[1.1] mt-[min(0.45vw,9px)]">
            {PRODUCT_DETAIL.name}
          </h1>
          <p className="text-[#3E454C] font-normal text-[18px] md:text-[min(1.62vw,31px)] leading-[1.2] mt-[min(0.2vw,4px)]">
            {PRODUCT_DETAIL.subtitle}
          </p>

          {/* Reviews Row */}
          <div className="mt-[min(1.7vw,33px)] flex items-center gap-[min(0.6vw,12px)]">
            <div className="flex items-center gap-[min(0.2vw,4px)] text-[#A5A7AA] text-[16px] md:text-[min(1.25vw,24px)] leading-none">
              <span>&#9733;</span>
              <span>&#9733;</span>
              <span>&#9733;</span>
              <span>&#9733;</span>
              <span>&#9733;</span>
            </div>
            <span className="text-[#3E454C] text-[15px] md:text-[min(1.25vw,24px)] font-normal">
              Reviews
            </span>
          </div>

          {/* Description */}
          <p className="mt-[min(0.7vw,14px)] max-w-[min(37vw,710px)] text-[#4E5761] font-normal text-[14px] md:text-[min(1.06vw,20px)] leading-[1.42]">
            {PRODUCT_DETAIL.description}
          </p>

          {/* Price + Red Add to Cart Button */}
          <div className="mt-[min(2.6vw,50px)] flex items-center gap-[min(2.35vw,45px)]">
            <span className="text-[#6E7378] font-normal text-[30px] md:text-[min(2.6vw,50px)] leading-none">
              ${PRODUCT_DETAIL.price}
            </span>
            <button
              type="button"
              onClick={handleAddToCart}
              className={`min-w-[155px] min-h-[44px] w-[min(12.65vw,243px)] h-[min(3.44vw,66px)] rounded-[min(0.42vw,8px)] text-white text-[15px] md:text-[min(1.3vw,25px)] font-normal transition-colors ${
                added
                  ? "bg-[#4E5761]"
                  : "bg-[#D91E24] hover:bg-[#BE191F]"
              }`}
            >
              {added ? "Added to cart" : "Add to cart"}
            </button>
          </div>

          {/* FAQ's & Composition */}
          <div className="mt-[min(10.8vw,208px)] max-w-[min(43vw,825px)] text-[#5A626A]">
            <h2 className="text-[#3E454C] font-semibold text-[24px] md:text-[min(2.15vw,41px)] leading-tight mb-[min(0.8vw,15px)]">
              FAQ&apos;s
            </h2>

            <p className="text-[#4E5761] font-semibold text-[13px] md:text-[min(0.92vw,17.5px)] leading-[1.4] mb-[min(1.15vw,22px)]">
              {PRODUCT_DETAIL.faq.question}
            </p>

            <button
              type="button"
              onClick={() => setFaqExpanded((v) => !v)}
              className="text-[#6A7178] hover:text-[#3E454C] text-[13px] md:text-[min(0.92vw,17.5px)] font-normal mb-[min(0.35vw,7px)] block"
            >
              {faqExpanded ? "See less" : "See more"}
            </button>

            {faqExpanded && (
              <div className="text-[#6A7178] text-[12.5px] md:text-[min(0.88vw,17px)] leading-[1.35]">
                {PRODUCT_DETAIL.faq.meta.map((line) => (
                  <p key={line}>{line}</p>
                ))}

                <h3 className="text-[#4E5761] font-semibold mt-[min(1.3vw,25px)] mb-[min(0.2vw,4px)]">
                  Learn More
                </h3>
                <p>{PRODUCT_DETAIL.faq.learnMore}</p>

                <h3 className="text-[#4E5761] font-semibold mt-[min(1.3vw,25px)] mb-[min(0.2vw,4px)]">
                  Clarins Plus
                </h3>
                <p>{PRODUCT_DETAIL.faq.clarinsPlus}</p>

                <h3 className="text-[#4E5761] font-semibold mt-[min(2.2vw,42px)] mb-[min(0.2vw,4px)]">
                  Composition
                </h3>
                <p className="uppercase">{PRODUCT_DETAIL.faq.composition}</p>
              </div>
            )}
          </div>

          {/* 2 Ingredient Cards (Centella & Apricot) */}
          <div className="mt-[min(5.2vw,100px)] grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-[min(1.25vw,24px)] max-w-[min(30.2vw,580px)]">
            {PRODUCT_DETAIL.ingredients.map((ing) => (
              <div
                key={ing.id}
                className="bg-white border border-[#D8D8D8] rounded-[min(0.31vw,6px)] p-[min(1.2vw,23px)] flex flex-col"
              >
                <div className="w-full aspect-square overflow-hidden bg-white">
                  <img
                    src={ing.image}
                    alt={ing.name}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-[#3E454C] font-semibold text-[16px] md:text-[min(1.04vw,20px)] mt-[min(1vw,19px)]">
                  {ing.name}
                </h3>
                <p className="text-[#5A626A] text-[12.5px] md:text-[min(0.8vw,15px)] leading-[1.4] mt-[min(0.45vw,9px)]">
                  {ing.summary}
                </p>
                <div className="mt-auto pt-[min(1.2vw,23px)]">
                  <button
                    type="button"
                    onClick={() => setActiveIngredient(ing)}
                    className="text-[#3E454C] font-semibold text-[11px] md:text-[min(0.73vw,14px)] tracking-[0.04em] uppercase underline underline-offset-4 hover:text-[#D91E24] transition-colors"
                  >
                    DISCOVER MORE
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {activeIngredient && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setActiveIngredient(null)}
        >
          <div
            className="bg-white rounded-xl max-w-md w-full p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-[#3E454C]">
                {activeIngredient.name}
              </h3>
              <button
                type="button"
                onClick={() => setActiveIngredient(null)}
                className="text-gray-500 hover:text-gray-800 text-2xl leading-none"
                aria-label="Close ingredient modal"
              >
                &times;
              </button>
            </div>
            <img
              src={activeIngredient.image}
              alt={activeIngredient.name}
              className="w-full aspect-square object-cover rounded-lg mb-4"
            />
            <p className="text-sm text-[#5A626A] leading-relaxed">
              {activeIngredient.fullText}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
