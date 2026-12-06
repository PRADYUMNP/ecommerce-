import Navbar from "./Navbar";

export default function PureBalanceHero() {
  return (
    <div className="w-full max-w-[1920px] mx-auto">
      <Navbar variant="solid" />

      <section className="relative w-full aspect-[1920/889] bg-[#E5C7AF] overflow-hidden">
        <img
          src="/images/pure-balance/hero-botanical.png"
          alt="SWISS image Pure Balance"
          className="w-full h-full object-cover object-[78%_center] select-none block"
        />
      </section>
    </div>
  );
}
