export default function PureBalanceStorySection() {
  return (
    <section className="relative w-full max-w-[1920px] mx-auto bg-[#E5C7AF] pt-[min(7.8vw,150px)] overflow-hidden">
      <div className="relative w-full">
        {/* Heading positioned inside the upper #E5C7AF canvas of the 4-model banner */}
        <div className="absolute inset-x-0 top-[min(7.6vw,146px)] z-10 text-center px-4">
          <p className="text-white font-normal text-[17px] sm:text-[26px] md:text-[min(3.15vw,60px)] leading-[1.2] drop-shadow-[0_2px_6px_rgba(0,0,0,0.16)]">
            Swiss Purity Empowered by Science
          </p>
          <h2 className="text-white font-bold text-[21px] sm:text-[34px] md:text-[min(4.15vw,80px)] leading-[1.15] mt-[min(0.45vw,9px)] drop-shadow-[0_3px_8px_rgba(0,0,0,0.22)]">
            Powerful Actives Targeted Cleansing
          </h2>
        </div>

        <img
          src="/images/pure-balance/models-banner.webp"
          alt="Four women holding Pure Balance cleansers"
          loading="lazy"
          decoding="async"
          className="w-full h-auto block select-none"
        />
      </div>
    </section>
  );
}
