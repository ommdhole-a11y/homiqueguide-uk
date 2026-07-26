import { DM_Sans, Fraunces } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata = {
  title: {
    default: "HomiqueGuide UK — Property Advice & Tools",
    template: "%s | HomiqueGuide UK",
  },
  description:
    "Expert UK property advice for buying, selling, renting, and investing. Calculators, city guides, and insights for the British property market.",
  metadataBase: new URL("https://homiqueguide.co.uk"),
  openGraph: {
    locale: "en_GB",
    type: "website",
    siteName: "HomiqueGuide UK",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-GB">
      <body
        className={`${dmSans.variable} ${fraunces.variable} font-sans antialiased`}
      >
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
