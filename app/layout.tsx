import type { Metadata } from "next";
import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ps2 from "../public/ps2.png";
import Navbar from "@/components/Navbar";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Eyelady Skateboards",
  description: "All others are dissolved",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased flex flex-col min-h-screen`}>
        <div className="fixed inset-0 -z-10">
          <Image
            src={ps2}
            alt=""
            fill
            priority
            sizes="100vw"
            style={{ objectFit: "cover", opacity: 0.3 }}
          />
          <div className="absolute inset-0 bg-black/65" />
        </div>

        <Navbar />

        <main className="flex-1 flex flex-col">
          {children}
        </main>
      </body>
    </html>
  );
}
