import type { Metadata } from "next";
import { Comfortaa } from "next/font/google";
import "./globals.css";

const comfortaa = Comfortaa({
  variable: "--font-comfortaa",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Content Creation Masterclass with PDEV",
  description:
    "Learn how to create content that converts, crack the algorithm, and turn your content into real income. Join the Content Creation Masterclass with Perspicacious (PDEV).",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${comfortaa.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#0b0b12] text-white">
        {children}
      </body>
    </html>
  );
}