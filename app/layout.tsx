import type { Metadata } from "next";
import { Quicksand, Geist } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Toaster } from "@/components/ui/sonner";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const quicksand = Quicksand({
  variable: "--font-quicksand",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "3Dish Menu",
  description: "3Dish Menu Application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="cozy" className={cn("font-sans", geist.variable, quicksand.variable)}>
      <body
        className={`${quicksand.variable} antialiased h-screen flex flex-col overflow-hidden font-sans bg-base-100`}
      >
        <Toaster position="top-center" richColors />
        {children}
        <Script
          type="module"
          src="https://cdn.jsdelivr.net/npm/@3dish-org/3dish-viewer@1.1.21/3dishviewer.min.js"
          strategy="lazyOnload"
        />
      </body>
    </html>
  );
}
