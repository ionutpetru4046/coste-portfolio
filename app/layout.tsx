
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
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
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
