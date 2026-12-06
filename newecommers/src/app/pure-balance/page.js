import PureBalanceHero from "@/components/PureBalanceHero";
import PureBalanceShowcase from "@/components/PureBalanceShowcase";
import PureBalanceStorySection from "@/components/PureBalanceStorySection";
import PureBalanceStepsAndProducts from "@/components/PureBalanceStepsAndProducts";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Pure Balance — SWISS image",
  description:
    "Swiss Purity Empowered by Science. Powerful Actives Targeted Cleansing.",
};

export default function PureBalancePage() {
  return (
    <main className="min-h-screen w-full bg-[#E5C7AF]">
      <PureBalanceHero />
      <PureBalanceShowcase />
      <PureBalanceStorySection />
      <PureBalanceStepsAndProducts />
      <Footer />
    </main>
  );
}
