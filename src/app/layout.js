import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: {
    default: "GreenSprout Eco Cleaning | Eco-Friendly Home & Office Cleaning",
    template: "%s | GreenSprout Eco Cleaning",
  },
  description:
    "GreenSprout Eco Cleaning delivers non-toxic, eco-friendly residential and commercial cleaning services in Minneapolis, MN.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${inter.variable} h-full antialiased`}
    >
      <body
        className={`${inter.className} flex min-h-screen flex-col bg-[#FAF9F6] text-[#1E293B]`}
      >
        <Navbar />
        <div className="flex flex-1 flex-col">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
