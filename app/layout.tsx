import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import Footer from "../components/Footer";
import Header from "../components/Header";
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
  title: {
    default: "Alberdi Ward | Sacrament Meeting Planner",
    template: "%s | Sacrament Meeting Planner",
  },
  description: "View and print Sunday meeting programs for Alberdi Ward.",
  metadataBase: new URL("https://sacrament-meetings-ten-theta.vercel.app"),
  openGraph: {
    images: [{ url: "/alberdi-ward.jpg", alt: "Alberdi Ward meetinghouse" }],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}