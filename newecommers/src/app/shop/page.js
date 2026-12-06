import Navbar from "@/components/Navbar";
import ShopCatalogSection from "@/components/ShopCatalogSection";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Shop All — SWISS image",
  description:
    "Explore the complete SWISS image skincare range including Aquaboost, Infinite Serums, Brightening, and Pure Balance.",
};

export default function ShopPage() {
  return (
    <main className="min-h-screen w-full bg-white">
      <Navbar variant="solid" />
      <ShopCatalogSection />
      <Footer />
    </main>
  );
}
