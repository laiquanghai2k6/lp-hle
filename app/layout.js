import { Instrument_Serif, Hanken_Grotesk } from "next/font/google";
import "./globals.css";

const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--f-serif" });
const sans = Hanken_Grotesk({ subsets: ["latin", "latin-ext"], variable: "--f-sans" });

export const metadata = {
  title: "MUSE SKIN | Your Skin, Your Story.",
  description: "Beauty products, skincare and beauty stories for women aged 18–30.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}