import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://coste-dev-portfolio.vercel.app"),

  title: {
    default: "Coste.Dev | Full Stack Developer",
    template: "%s | Coste.Dev",
  },

  description:
    "Coste Ionut Petru — Full Stack Developer based in Dublin, Ireland. Building modern web applications and digital products with React, Next.js, TypeScript and Node.js.",

  applicationName: "Coste.Dev",

  alternates: {
    canonical: "/",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },

  openGraph: {
    title: "Coste.Dev | Full Stack Developer",
    description:
      "Full Stack Developer based in Dublin, Ireland. Explore projects built with React, Next.js, TypeScript and Node.js.",
    url: "https://coste-dev-portfolio.vercel.app",
    siteName: "Coste.Dev",
    locale: "en_IE",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Coste.Dev | Full Stack Developer",
    description:
      "Full Stack Developer based in Dublin, Ireland. React, Next.js, TypeScript and Node.js.",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
