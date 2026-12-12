"use client";

import { useState } from "react";
import { BEST_SELLERS } from "@/data/homeData";
import { useCart } from "@/context/CartContext";

export default function BestSellersSection() {
  const { addToCart } = useCart();
  const [addedId, setAddedId] = useState(null);

  const handleQuickAdd = (product) => {
    addToCart(product);
    setAddedId(product.id);
    setTimeout(() => {
      setAddedId((prev) => (prev === product.id ? null : prev));
    }, 1100);
  };

  return (
    <section
      id="best-sellers"
      className="w-full max-w-[1920px] mx-auto bg-[#EBEBEB] pb-[min(4.5vw,86px)]"
    >
      <h2 className="text-center text-[#4E5761] font-normal text-[28px] sm:text-[35px] leading-[1.15] mb-[min(3.1vw,60px)]">
        Best-Sellers
      </h2>

      <div className="px-4 md:pl-[min(5.57vw,107px)] md:pr-[min(5.1vw,98px)]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-[min(1.98vw,38px)]">
          {BEST_SELLERS.map((product) => {
            const isAdded = addedId === product.id;

            return (
              <div
                key={product.id}
                className="group bg-white rounded-[min(0.625vw,12px)] shadow-[0_3px_10px_rgba(0,0,0,0.08)] border border-[#E0E0E0] p-[min(0.94vw,18px)] flex flex-col"
              >
                {/* Product Image Frame */}
                <div className="relative w-full aspect-[364/336] border border-[#E8E8E8] rounded-[min(0.42vw,8px)] bg-white overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <img
                      src={product.image}
                      alt={`${product.range} ${product.title.replace("\n", " ")}`}
                      loading="lazy"
                      decoding="async"
                      className={`${product.imageClass} transition-all duration-300 ${
                        product.hoverImage
                          ? "group-hover:opacity-0"
                          : "group-hover:scale-105"
                      }`}
                    />
                  </div>

                  {product.hoverImage && (
                    <img
                      src={product.hoverImage}
                      alt={`${product.range} ${product.title.replace("\n", " ")} texture`}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />
                  )}
                </div>

                {/* Product Details */}
                <div className="mt-[min(1.15vw,22px)] flex items-start justify-between gap-2 px-[min(0.2vw,4px)]">
                  <div>
                    <p className="text-[13px] md:text-[min(0.94vw,18px)] text-[#5A626A] font-medium leading-tight">
                      {product.range}
                    </p>
                    <h3 className="text-[16px] md:text-[min(1.2vw,23px)] text-[#3F464D] font-medium leading-[1.22] mt-[min(0.2vw,4px)] whitespace-pre-line">
                      {product.title}
                    </h3>
                  </div>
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
    </section>
  );
}
