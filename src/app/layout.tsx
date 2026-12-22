import type { Metadata, Viewport } from "next";
import {
  Instrument_Serif,
  JetBrains_Mono,
  Manrope,
  Syne,
} from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Al Najath J — Frontend Developer",
  description:
    "Frontend developer in Chennai building production-grade e-commerce interfaces with React.js, Next.js, TypeScript and Tailwind CSS.",
  keywords: [
    "Al Najath J",
    "Frontend Developer",
    "React.js",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Chennai",
  ],
  authors: [{ name: "Al Najath J" }],
  openGraph: {
    title: "Al Najath J — Frontend Developer",
    description:
      "Production-grade e-commerce interfaces built with React.js, Next.js, TypeScript and Tailwind CSS.",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Al Najath J — Frontend Developer",
    description:
      "Production-grade e-commerce interfaces built with React.js, Next.js, TypeScript and Tailwind CSS.",
  },
};

export const viewport: Viewport = {
  themeColor: "#050506",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${syne.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
