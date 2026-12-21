import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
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
    card: "summary_large_image",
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
          <div aria-hidden="true" className="fixed inset-0 -z-10 bg-atmosphere" />

          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[10000] focus:px-3 focus:py-2 focus:bg-black focus:text-accent focus:outline-2 focus:outline-accent font-mono text-xs"
          >
            Skip to content
          </a>

          <Navbar />

          <main id="main" className="flex-1 flex flex-col">
            {children}
          </main>

          <Footer />
        </ThemeShell>
      </body>
    </html>
  );
}
