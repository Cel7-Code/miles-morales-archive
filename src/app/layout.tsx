import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Footer from "@/components/Footer";
import FloatingThemeDock from "@/components/FloatingThemeDock";
import Navbar from "@/components/Navbar";
import SpiderCursorTrail from "@/components/SpiderCursorTrail";
import SpiderSwingTransition from "@/components/SpiderSwingTransition";
import { SpiderThemeProvider } from "@/context/SpiderThemeContext";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Spider-Verse Archive — Miles Morales & Gwen Stacy",
  description:
    "A fan-made character and multiverse guide to Spider-Miles, Spider-Gwen, and the worlds between them.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-screen flex flex-col">
        <SpiderThemeProvider>
          <Navbar />
          {children}
          <Footer />
          <FloatingThemeDock />
          <SpiderCursorTrail />
          <SpiderSwingTransition />
        </SpiderThemeProvider>
      </body>
    </html>
  );
}
