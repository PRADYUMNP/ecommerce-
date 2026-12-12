import Navbar from "./Navbar";

export default function HeroSection() {
  return (
    <section className="relative w-full max-w-[1920px] mx-auto aspect-[1920/1204] bg-[#EBEBEB] overflow-hidden">
      <Navbar variant="overlay" />

      <img
        src="/images/hero-bg.webp"
        alt="Swiss Image Alpine Glacier Skincare"
        fetchPriority="high"
        decoding="sync"
        className="w-full h-full object-cover object-center select-none block"
      />

      <img
        src="/images/hero-banner-text.webp"
        alt="Your Beauty. Your Strength. Discover the power of Swiss skincare, where advanced science meets the purity of Alpine ingredients."
        fetchPriority="high"
        decoding="sync"
        className="pointer-events-none select-none absolute left-[5.5%] top-[39%] w-[36%] h-auto z-10"
      />

      <img
        src="/images/hero-mountain.webp"
        alt=""
        aria-hidden="true"
        decoding="async"
        className="pointer-events-none select-none absolute left-0 top-[70.73%] w-[54.14%] h-auto z-10"
      />
    </section>
  );
}
