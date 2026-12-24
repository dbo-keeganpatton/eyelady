import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./season.css";
import Navbar from "@/components/Navbar";
import ChristmasPresent from "@/components/ChristmasPresent";
import Footer from "@/components/Footer";
import { SeasonGarland, SeasonSky } from "@/components/SeasonDecor";
import { ThemeShell } from "@/components/ui/theme";
import { seasonScript } from "@/lib/season";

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
    // The script below adds data-season to <html> before React hydrates, hence suppressHydrationWarning.
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: seasonScript }} />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased flex flex-col min-h-screen`}>
        <ThemeShell>
          <div aria-hidden="true" className="fixed inset-0 -z-10 bg-atmosphere" />
          <SeasonSky />

          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[10000] focus:px-3 focus:py-2 focus:bg-black focus:text-accent focus:outline-2 focus:outline-accent font-mono text-xs"
          >
            Skip to content
          </a>

          <Navbar />
          <SeasonGarland />

          <main id="main" className="flex-1 flex flex-col">
            {children}
          </main>

          <Footer />
          <ChristmasPresent />
        </ThemeShell>
      </body>
    </html>
  );
}
