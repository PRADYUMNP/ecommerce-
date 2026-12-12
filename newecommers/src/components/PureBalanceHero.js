import Navbar from "./Navbar";

export default function PureBalanceHero() {
  return (
    <div className="w-full bg-white">
      <Navbar variant="solid" />

      <div className="w-full bg-[#E5C7AF]">
        <section className="relative w-full max-w-[1920px] mx-auto aspect-[1920/1080] bg-[#E5C7AF] overflow-hidden">
          <img
            src="/images/pure-balance/hero-banner.webp"
            alt="SWISS image Pure Balance"
            fetchPriority="high"
            decoding="sync"
            className="w-full h-full object-cover object-center select-none block"
          />
        </section>
      </div>
    </div>
  );
}
