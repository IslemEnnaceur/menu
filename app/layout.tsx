import type { Metadata } from "next";
import { Space_Grotesk, Geist } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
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
    <html lang="en" data-theme="bumblebee" className={cn("font-sans", geist.variable)}>
      <body
        className={`${spaceGrotesk.variable} bg-base-200 h-[100dvh] flex flex-col overflow-hidden font-sans`}
      >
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
