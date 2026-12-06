import HeroSection from "@/components/HeroSection";
import NewLaunchSection from "@/components/NewLaunchSection";
import ShopByConcernSection from "@/components/ShopByConcernSection";
import BestSellersSection from "@/components/BestSellersSection";
import ShopByRangeSection from "@/components/ShopByRangeSection";
import ProvenScienceSection from "@/components/ProvenScienceSection";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <main className="min-h-screen w-full bg-[#EBEBEB]">
      <HeroSection />
      <NewLaunchSection />
      <ShopByConcernSection />
      <BestSellersSection />
      <ShopByRangeSection />
      <ProvenScienceSection />
      <Footer />
    </main>
  );
}
