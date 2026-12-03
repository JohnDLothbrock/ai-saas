
import type { Metadata } from "next";
import { Inter } from "next/font/google";

// @ts-ignore - Next.js handles global CSS imports
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Genius AI SaaS Platform",
  description: "AI SaaS Platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
