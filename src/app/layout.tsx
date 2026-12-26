import type { Metadata, Viewport } from "next";
import { Archivo, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./theme-provider";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { SITE } from "@/lib/site";
import SmoothScrollProvider from "@/components/smooth-scroll-provider";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

// Canonical and social tags are set per page (see pageMetadata), never here: children
// inherit layout metadata, which would point every page at the home page.
export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.title, template: `%s — ${SITE.name}` },
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: SITE.name, url: SITE.url }],
  robots: { "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf9f6" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${archivo.variable} ${jakarta.variable}`} suppressHydrationWarning>
      <body className="min-h-screen flex flex-col bg-background text-foreground font-sans antialiased selection:bg-[#ff5c28] selection:text-white">
        <ThemeProvider>
          <Navbar />
          <main className="flex-1 flex flex-col pt-16 sm:pt-20">
            <SmoothScrollProvider>{children}</SmoothScrollProvider>
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
