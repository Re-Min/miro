import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

const displayFont = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
});

const sansFont = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Microlect – Scale with 100M+ Micro-Creators",
  description:
    "Launch creator campaigns on autopilot. Microlect finds, manages, and pays micro-creators while you only pay for verified results.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${displayFont.variable} ${sansFont.variable} antialiased`}>
        <div className="relative flex min-h-screen flex-col">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(94,234,212,0.15),_transparent_45%)]" />
          <SiteHeader />
          <main className="flex-1 px-4 py-12">
            <div className="mx-auto w-full max-w-6xl space-y-24">{children}</div>
          </main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
