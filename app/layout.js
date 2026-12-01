import { Comfortaa, DM_Sans } from "next/font/google";
import "./globals.css";

const logoFont = Comfortaa({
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
  title: "Hawa Gym — Women-Only Exercise & Fitness Studio",
  description:
    "Hawa Gym offers premium equipment, exercise classes, and experienced coaches for women in Indonesia.",
  icons: { icon: "/images/logo.png" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${logoFont.variable} ${bodyFont.variable}`}>
      <body>{children}</body>
    </html>
  );
}
