import { CONCERN_ITEMS } from "@/data/homeData";

export default function ShopByConcernSection() {
  return (
    <section
      id="shop-by-concern"
      className="w-full max-w-[1920px] mx-auto bg-[#EBEBEB] pt-[min(1vw,20px)] pb-[min(5.5vw,106px)]"
    >
      <h2 className="text-center text-[#4E5761] font-normal text-[28px] sm:text-[35px] leading-[1.15] mb-[min(2.2vw,42px)]">
        Shop by Concern
      </h2>

      <div className="max-w-[min(71vw,1364px)] mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-6 md:gap-x-[min(1.4vw,26px)] md:gap-y-[min(2vw,38px)]">
          {CONCERN_ITEMS.map((item) => (
            <a
              key={item.id}
              href="#best-sellers"
              className="group block text-left"
            >
              <div className="w-full aspect-[554/312] rounded-[min(0.65vw,12px)] overflow-hidden bg-[#DCDCDC]">
                <img
                  src={item.image}
                  alt={item.label}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <p className="mt-[min(0.65vw,12px)] text-[#5A626A] font-normal text-[15px] md:text-[min(1.15vw,22px)] leading-[1.2]">
                {item.label}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
