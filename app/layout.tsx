import type { Metadata, Viewport } from "next";
import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ps2 from "../public/ps2.png";
import Navbar from "@/components/Navbar";
import { ThemeShell } from "@/components/ui/theme";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Eyelady Skateboards",
  description: "All others are dissolved",
  metadataBase: new URL("https://eyelady.net"),
  openGraph: {
    title: "Eyelady Skateboards",
    description: "All others are dissolved",
    url: "/",
    siteName: "Eyelady Skateboards",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Eyelady Skateboards",
    description: "All others are dissolved",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#050505",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased flex flex-col min-h-screen`}>
        <ThemeShell>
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

          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[10000] focus:px-3 focus:py-2 focus:bg-black focus:text-blue-400 font-mono text-xs"
          >
            Skip to content
          </a>

          <Navbar />

          <main id="main" className="flex-1 flex flex-col">
            {children}
          </main>
        </ThemeShell>
      </body>
    </html>
  );
}
