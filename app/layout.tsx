import type { Metadata } from "next";
import { Ultra, Chivo, Bitter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SpeedInsights } from "@vercel/speed-insights/next";

// Display: Ultra, the Halftone slab. It has no Cyrillic, so the Cyrillic
// product names are set in Bitter at 800 (see --font-cyrillic in tokens.css).
const ultra = Ultra({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-ultra",
  display: "swap",
});

const chivo = Chivo({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-chivo",
  display: "swap",
});

const bitter = Bitter({
  weight: "800",
  subsets: ["latin", "cyrillic"],
  variable: "--font-bitter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    template: "%s | Storbes Market",
    default: "Storbes Market",
  },
  description:
    "Storbes Market is Erie's local Ukrainian grocery store. We carry drinks, sweets, deli meats, cheeses, seafood, and more from Ukraine and post-Soviet countries.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${ultra.variable} ${chivo.variable} ${bitter.variable}`}
    >
      <body className="site">
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Navbar />
        <div className="site__main">{children}</div>
        <Footer />
        <SpeedInsights />
      </body>
    </html>
  );
}
