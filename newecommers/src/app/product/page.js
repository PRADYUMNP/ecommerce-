import Navbar from "@/components/Navbar";
import ProductDetailSection from "@/components/ProductDetailSection";
import RecentlyViewedSection from "@/components/RecentlyViewedSection";
import ProductComparisonSection from "@/components/ProductComparisonSection";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Pure Balance Pore Clarifying Cleansing Oil — SWISS image",
  description:
    "Enriched with Apricot Oil, Centella & Sunflower Seed Oil to dissolve makeup, sunscreen & impurities while leaving skin soft & balanced.",
};

export default function ProductPage() {
  return (
    <main className="min-h-screen w-full bg-white">
      <Navbar variant="solid" />
      <ProductDetailSection />
      <RecentlyViewedSection />
      <ProductComparisonSection />
      <Footer />
    </main>
  );
}
