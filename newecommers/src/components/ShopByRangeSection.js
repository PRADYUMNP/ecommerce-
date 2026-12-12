import Link from "next/link";
import { RANGE_ITEMS } from "@/data/homeData";

export default function ShopByRangeSection() {
  return (
    <section
      id="shop-by-range"
      className="w-full max-w-[1920px] mx-auto bg-[#EBEBEB] pb-[min(6.7vw,128px)]"
    >
      <h2 className="text-center text-[#4E5761] font-normal text-[28px] sm:text-[35px] leading-[1.15] mb-[min(2.7vw,52px)]">
        Shop By Range
      </h2>

      <div className="px-4 md:pl-[min(4.69vw,90px)] md:pr-[min(7.5vw,144px)]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-5 md:gap-x-[min(0.94vw,18px)] md:gap-y-[min(1.15vw,22px)]">
          {RANGE_ITEMS.map((item) => (
            <Link
              key={item.id}
              href={item.id === "pure-balance" ? "/pure-balance" : "/#best-sellers"}
              className="group relative block w-full aspect-[834/376] overflow-hidden bg-[#DCDCDC]"
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />

              {/* Subtle bottom-left gradient for crisp legibility on light banners */}
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-black/15 via-transparent to-transparent"
                aria-hidden="true"
              />

              <div className="absolute left-[min(1.7vw,33px)] bottom-[min(1.55vw,30px)] z-10 text-white">
                <h3 className="text-[22px] sm:text-[26px] md:text-[min(1.92vw,37px)] font-medium leading-[1.15] drop-shadow-[0_1px_4px_rgba(0,0,0,0.18)]">
                  {item.title}
                </h3>
                <p className="text-[14px] sm:text-[16px] md:text-[min(1.25vw,24px)] font-medium mt-[min(0.2vw,4px)] flex items-center gap-1.5 drop-shadow-[0_1px_4px_rgba(0,0,0,0.18)]">
                  <span>Shop Range</span>
                  <span className="transition-transform duration-200 group-hover:translate-x-1">
                    &gt;
                  </span>
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
