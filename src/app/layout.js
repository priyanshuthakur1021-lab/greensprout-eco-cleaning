import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import ScrollProgressBar from "@/components/ScrollProgressBar";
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

const THEME_INIT_SCRIPT = `
(function() {
  try {
    var stored = localStorage.getItem('greensprout-theme');
    document.documentElement.classList.toggle('dark', stored === 'dark');
  } catch (e) {}
})();
`;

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
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} ${inter.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body
        className={`${inter.className} flex min-h-screen flex-col bg-[#FAF9F6] text-[#1E293B] transition-colors duration-200 dark:bg-[#0F1A14] dark:text-[#E8F3EC]`}
      >
        <ScrollProgressBar />
        <Navbar />
        <main className="flex flex-1 flex-col">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
