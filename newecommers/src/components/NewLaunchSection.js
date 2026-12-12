import Link from "next/link";
import { NEW_LAUNCH_ITEMS } from "@/data/homeData";

export default function NewLaunchSection() {
  return (
    <section className="w-full max-w-[1920px] mx-auto bg-[#EBEBEB]">
      {/* Brand Intro Statement */}
      <div
        id="our-story"
        className="pt-[min(4.7vw,90px)] pb-[min(5.9vw,114px)] px-6 text-center"
      >
        <p className="max-w-[min(64vw,1220px)] mx-auto text-[#4E5761] font-normal text-[16px] sm:text-[18px] md:text-[min(1.68vw,32px)] leading-[1.42] tracking-[-0.005em]">
          We bring Swiss skin care expertise closer and make it accessible
          <br className="hidden md:inline" /> for women. Inspired by pure Swiss
          Alpine Glacier Water, we marry nature
          <br className="hidden md:inline" /> with science to provide innovative
          products that add a magic touch
          <br className="hidden md:inline" /> to your skin, bringing
          women&apos;s beauty to the surface.
        </p>
      </div>

      {/* New Launch */}
      <div id="new-launch" className="pb-[min(5.8vw,112px)]">
        <h2 className="text-center text-[#4E5761] font-normal text-[28px] sm:text-[35px] leading-[1.15] mb-[min(3.5vw,68px)]">
          New Launch
        </h2>

        <div className="px-4 md:px-[min(6.3vw,121px)]">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-[min(2.03vw,39px)]">
            {NEW_LAUNCH_ITEMS.map((item) => (
              <Link
                key={item.id}
                href="/pure-balance"
                className="group relative block w-full aspect-[392/594] overflow-hidden bg-white cursor-pointer"
              >
                {/* Default Lifestyle Image */}
                <img
                  src={item.lifestyleImg}
                  alt={`${item.range} ${item.name}`}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-opacity duration-300 ease-in-out group-hover:opacity-0"
                />

                {/* Hover Bottle Image on Crisp White Background */}
                <div className="absolute inset-0 bg-white flex items-center justify-center opacity-0 transition-opacity duration-300 ease-in-out group-hover:opacity-100">
                  <img
                    src={item.bottleImg}
                    alt={`${item.range} ${item.name} bottle`}
                    loading="lazy"
                    decoding="async"
                    className="h-[92%] w-auto object-contain"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
