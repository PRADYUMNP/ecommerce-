import { CONCERN_ITEMS } from "@/data/homeData";

export default function ShopByConcernSection() {
  return (
    <section
      id="shop-by-concern"
      className="w-full max-w-[1920px] mx-auto bg-[#EBEBEB] pt-[min(1.5vw,28px)] pb-[min(6.4vw,122px)]"
    >
      <h2 className="text-center text-[#4E5761] font-normal text-[34px] md:text-[min(4.27vw,82px)] leading-[1.15] mb-[min(2.5vw,48px)]">
        Shop by Concern
      </h2>

      <div className="px-4 md:pl-[min(5.88vw,113px)] md:pr-[min(4.63vw,89px)]">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-5 gap-y-8 md:gap-x-[min(1.65vw,32px)] md:gap-y-[min(2.6vw,50px)]">
          {CONCERN_ITEMS.map((item) => (
            <a
              key={item.id}
              href="#best-sellers"
              className="group block text-left"
            >
              <div className="w-full aspect-[554/312] rounded-[min(0.75vw,14px)] overflow-hidden bg-[#DCDCDC]">
                <img
                  src={item.image}
                  alt={item.label}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <p className="mt-[min(0.78vw,15px)] text-[#5A626A] font-normal text-[18px] md:text-[min(1.58vw,30px)] leading-[1.2]">
                {item.label}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
