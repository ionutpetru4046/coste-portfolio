import type { Metadata } from "next";
import type { ReactNode } from "react";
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
  title: "Coste.Dev | Full Stack Developer",
  description:
    "Coste Ionut Petru — Full Stack Developer based in Dublin, Ireland. Building modern web applications and digital products with React, Next.js, TypeScript and Node.js.",
  applicationName: "Coste.Dev",
  openGraph: {
    title: "Coste.Dev | Full Stack Developer",
    description:
      "Building thoughtful digital experiences and reliable full-stack products.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
