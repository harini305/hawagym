import { Baloo_2, DM_Sans } from "next/font/google";
import "./globals.css";

const logoFont = Baloo_2({
  subsets: ["latin"],
  variable: "--font-logo",
  display: "swap",
});

const bodyFont = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata = {
  title: "Hawa Gym — Sanggar Senam & Fitness Khusus Wanita",
  description:
    "Hawa Gym hadir dengan peralatan premium, kelas senam, dan coach trainer berpengalaman untuk perempuan Indonesia.",
  icons: { icon: "/images/logo.png" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${logoFont.variable} ${bodyFont.variable}`}>
      <body>{children}</body>
    </html>
  );
}
