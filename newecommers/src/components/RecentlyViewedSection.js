"use client";

import { useState } from "react";
import Link from "next/link";
import { RECENTLY_VIEWED_ITEMS } from "@/data/productData";
import { useCart } from "@/context/CartContext";

export default function RecentlyViewedSection() {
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
    <section className="w-full max-w-[1920px] mx-auto bg-white pt-[min(6vw,115px)] pb-[min(5.2vw,100px)]">
      <h2 className="px-4 md:pl-[min(2.86vw,55px)] text-[#4E5761] font-normal text-[28px] sm:text-[35px] leading-tight mb-[min(2.3vw,44px)]">
        Recently Viewed
      </h2>

      <div className="px-4 md:pl-[min(2.86vw,55px)] md:pr-[min(3.5vw,67px)]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-[min(2.1vw,40px)]">
          {RECENTLY_VIEWED_ITEMS.map((product) => {
            const isAdded = addedId === product.id;

            return (
              <div
                key={product.id}
                className="group bg-white rounded-[min(0.625vw,12px)] shadow-[0_3px_10px_rgba(0,0,0,0.08)] border border-[#E0E0E0] p-[min(0.94vw,18px)] flex flex-col"
              >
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
