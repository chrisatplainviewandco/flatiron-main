import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

// Load Inter font from Google Fonts and expose as CSS variable for Tailwind
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

// Metadata for SEO and browser tab title
export const metadata: Metadata = {
  title: "Flatiron Realty Capital",
  description: "Real estate at speed: the fastest private lender in luxury home building in the world",
};

/**
 * Root layout wrapper for all pages
 * - Applies Inter font globally via CSS variable
 * - Sets antialiased rendering for text quality
 * - All page content renders as {children}
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
