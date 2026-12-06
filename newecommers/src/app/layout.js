import "@fontsource/jost/300.css";
import "@fontsource/jost/400.css";
import "@fontsource/jost/500.css";
import "@fontsource/jost/600.css";
import "@fontsource/jost/700.css";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";

export const metadata = {
  title: "SWISS image — Swiss Alpine Skincare",
  description:
    "Inspired by pure Swiss Alpine Glacier Water, we marry nature with science to provide innovative skin care products.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className="font-sans bg-[#EBEBEB] text-[#4E5761] overflow-x-hidden"
      >
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
