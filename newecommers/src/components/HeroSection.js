import Navbar from "./Navbar";

export default function HeroSection() {
  return (
    <section className="relative w-full max-w-[1920px] mx-auto aspect-[1920/1204] bg-[#EBEBEB] overflow-hidden">
      <Navbar variant="overlay" />

      <img
        src="/images/hero-bg.png"
        alt="Swiss Image Alpine Glacier Skincare"
        className="w-full h-full object-cover object-center select-none block"
      />

      <img
        src="/images/hero-mountain.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none absolute left-0 top-[70.73%] w-[54.14%] h-auto z-10"
      />
    </section>
  );
}
