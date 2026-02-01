import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "EdgePulse Predictor",
  description: "Interactive sandbox for projecting casino game signals in real time.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full bg-zinc-100 dark:bg-black">
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-full bg-[radial-gradient(circle_at_top,_rgba(99,102,241,0.12)_0%,_transparent_55%)] antialiased text-zinc-900 dark:text-zinc-100`}
      >
        {children}
      </body>
    </html>
  );
}
