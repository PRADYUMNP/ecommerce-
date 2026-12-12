"use client";

import { useState } from "react";
import Link from "next/link";
import { SHOP_TABS, SHOP_PRODUCTS } from "@/data/shopData";
import { useCart } from "@/context/CartContext";

export default function ShopCatalogSection() {
  const { addToCart } = useCart();
  const [activeTab, setActiveTab] = useState("Shop All");
  const [addedId, setAddedId] = useState(null);

  const visibleProducts =
    activeTab === "Shop All"
      ? SHOP_PRODUCTS
      : SHOP_PRODUCTS.filter((p) => p.categories.includes(activeTab));

  const handleAdd = (product) => {
    addToCart(product);
    setAddedId(product.id);
    setTimeout(() => {
      setAddedId((prev) => (prev === product.id ? null : prev));
    }, 1100);
  };

  return (
    <section className="w-full max-w-[1920px] mx-auto bg-white">
      {/* Category Filter Tabs */}
      <div className="px-4 md:pl-[min(5.2vw,100px)] md:pr-[min(5.2vw,100px)] pt-[min(2.6vw,50px)] pb-[min(3.5vw,68px)]">
        <div className="flex flex-wrap items-center gap-5 md:gap-[min(2.6vw,50px)]">
          {SHOP_TABS.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`text-[18px] sm:text-[22px] md:text-[min(2.25vw,43px)] font-normal leading-tight transition-colors ${
                  isActive
                    ? "text-[#7A7E83]"
                    : "text-[#7A7E83] hover:text-[#4E5761]"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </div>

      {/* 4-Column Product Grid */}
      <div className="px-4 md:pl-[min(6.98vw,134px)] md:pr-[min(9.32vw,179px)] pb-[min(8.2vw,158px)]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-8 md:gap-x-[min(3.28vw,63px)] md:gap-y-[min(3.5vw,67px)]">
          {visibleProducts.map((product) => {
            const isAdded = addedId === product.id;

            return (
              <div
                key={product.id}
                className="group bg-white rounded-[min(0.45vw,9px)] border border-[#F2F2F2] shadow-[0_1px_6px_rgba(0,0,0,0.03)] p-[min(0.75vw,14px)] flex flex-col"
              >
                {/* Inner Bordered Image Frame */}
                <Link
                  href="/product"
                  className="relative block w-full aspect-[330/296] border border-[#ECECEC] rounded-[min(0.35vw,7px)] bg-white overflow-hidden"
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

                {/* Title + Optional Price */}
                <div className="mt-[min(0.95vw,18px)] flex items-start justify-between gap-2 px-[min(0.15vw,3px)]">
                  <Link href="/product" className="block">
                    <p className="text-[12px] md:text-[min(0.78vw,15px)] text-[#5A626A] font-medium leading-tight">
                      {product.range}
                    </p>
                    <h3 className="text-[14px] md:text-[min(1.04vw,20px)] text-[#4E5761] font-medium leading-[1.2] mt-[min(0.15vw,3px)] whitespace-pre-line">
                      {product.title}
                    </h3>
                  </Link>
                  {product.showPrice && (
                    <span className="text-[14px] md:text-[min(1.06vw,20px)] text-[#5A626A] font-medium leading-tight shrink-0">
                      ${product.price}
                    </span>
                  )}
                </div>

                {/* Action Pill Button */}
                <div className="mt-auto pt-[min(1.4vw,27px)] pb-[min(0.2vw,4px)] px-[min(0.15vw,3px)]">
                  <button
                    type="button"
                    onClick={() => handleAdd(product)}
                    className={`inline-flex items-center justify-center border rounded-full px-[min(0.95vw,18px)] py-[min(0.32vw,6px)] text-[10px] md:text-[min(0.6vw,11.5px)] font-medium tracking-[0.03em] transition-colors ${
                      isAdded
                        ? "bg-[#4E5761] text-white border-[#4E5761]"
                        : "bg-white text-[#5A626A] border-[#C8C8C8] hover:bg-[#4E5761] hover:text-white hover:border-[#4E5761]"
                    }`}
                  >
                    {isAdded ? "ADDED" : product.buttonLabel}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Full-Width Mountain Banner Above Footer */}
      <div className="w-full overflow-hidden">
        <img
          src="/images/shop/mountain-banner.webp"
          alt="SWISS image Alpine Peak"
          loading="lazy"
          decoding="async"
          className="w-full h-auto block select-none"
        />
      </div>
    </section>
  );
}
