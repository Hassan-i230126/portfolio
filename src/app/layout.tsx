import type { Metadata } from "next";
import { Inter, Fira_Code } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import ParticleNetwork from "@/components/ParticleNetwork";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const firaCode = Fira_Code({
  variable: "--font-fira-code",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Hassan Ali Waqar - Portfolio",
  description: "Building Production-Grade AI Systems",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${firaCode.variable} font-sans bg-white text-gray-900 antialiased min-h-screen flex flex-col`}
      >
        <ParticleNetwork />
        <Navbar />
        <main className="flex-grow relative z-10">
          {children}
        </main>
      </body>
    </html>
  );
}
