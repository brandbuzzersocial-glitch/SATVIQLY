import type { Metadata } from "next";
import "./globals.css";
import SmoothScroller from "@/components/SmoothScroller";
import MeshGradientBg from "@/components/ui/MeshGradientBg";
import Navbar from "@/components/ui/Navbar";

export const metadata: Metadata = {
  title: "Satviqly Food | Sweetness Engineered by Nature",
  description: "India's first research-led monk fruit and allulose sweetener company. Make sugar replacement practical, permanent, and Indian.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <SmoothScroller>
          <Navbar />
          <MeshGradientBg />
          {children}
        </SmoothScroller>
      </body>
    </html>
  );
}
