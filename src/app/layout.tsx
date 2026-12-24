import type { Metadata } from "next";
import { Archivo, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./theme-provider";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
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

export const metadata: Metadata = {
  title: "Laniyan Abdul-Qawi — Developer Advocate",
  description:
    "Developer Advocate specializing in building exceptional digital experiences, developer tooling, and technical education.",
  openGraph: {
    title: "Laniyan Abdul-Qawi — Developer Advocate",
    description:
      "Developer Advocate specializing in building exceptional digital experiences, developer tooling, and technical education.",
  },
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
