import { Instrument_Serif, Hanken_Grotesk } from "next/font/google";
import "./globals.css";

const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--f-serif" });
const sans = Hanken_Grotesk({ subsets: ["latin", "latin-ext"], variable: "--f-sans" });

export const metadata = {
  title: "MUSE SKIN | Your Skin, Your Story.",
  description: "Mỹ phẩm, chăm sóc da và câu chuyện làm đẹp dành cho phái nữ 18–30 tuổi.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi" className={`${serif.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
