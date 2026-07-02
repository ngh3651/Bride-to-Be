import type { Metadata } from "next";
import { Cormorant_Garamond, Geist, Geist_Mono, Noto_Serif_KR } from "next/font/google";
import "./globals.css";
import { Providers } from "@/context/Providers";
import { Header } from "@/components/Header";
import { BottomNav } from "@/components/BottomNav";
import { Footer } from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const notoSerifKr = Noto_Serif_KR({
  variable: "--font-serif",
  weight: ["500", "600", "700"],
  subsets: ["latin"],
});

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-cormorant",
  weight: ["500", "600"],
  style: ["normal", "italic"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "드레스투어",
  description: "예비 신부를 위한 드레스 투어 쇼핑몰",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`${geistSans.variable} ${geistMono.variable} ${notoSerifKr.variable} ${cormorantGaramond.variable} h-dvh antialiased`}
    >
      <body className="h-full bg-stone-100">
        <div className="mx-auto flex h-full w-full max-w-screen-xl flex-col bg-background">
          <Providers>
            <Header />
            <main className="flex-1 overflow-y-auto scroll-smooth">
              {children}
              <Footer />
            </main>
            <BottomNav />
          </Providers>
        </div>
      </body>
    </html>
  );
}
