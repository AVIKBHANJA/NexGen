import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Suspense } from "react";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "NexGen Studio | Modern Digital Solutions for Startups",
  description:
    "We create stunning websites, AI-powered tools, and automation solutions for startups and small businesses.",
  keywords:
    "web design, web development, AI tools, chatbots, automation, freelance agency",
  openGraph: {
    title: "NexGen Studio | Modern Digital Solutions",
    description: "Building the digital future for startups and creators.",
    url: "https://nexgenstudio.com",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} bg-white text-gray-900`}>
        <Suspense fallback={null}>
          <Navigation />
        </Suspense>
        {children}
        <Footer />
      </body>
    </html>
  );
}
