import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#1f5fcc",
};

export const metadata: Metadata = {
  title: {
    default: "Slake Water Inc. | Premium water delivered to your door",
    template: "%s | Slake Water Inc.",
  },
  description:
    "Alkaline, reverse osmosis and distilled water in 5-gallon bottles, delivered to your home or business Monday through Friday.",
  openGraph: {
    title: "Slake Water Inc. | Premium water delivered to your door",
    description:
      "Alkaline, reverse osmosis and distilled water in 5-gallon (18.9 L) bottles, delivered Monday through Friday.",
    type: "website",
    locale: "en_CA",
    siteName: "Slake Water Inc.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={plusJakartaSans.variable}>
      <body className="min-h-screen flex flex-col bg-[#F8FBFF] text-[#0B1F3A] font-sans antialiased selection:bg-sky-200 selection:text-[#0B1F3A]">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
