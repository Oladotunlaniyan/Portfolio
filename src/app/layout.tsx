import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "./theme-provider";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

export const metadata: Metadata = {
  title: "Laniyan Abdul-Qawi — Developer Advocate & Software Engineer",
  description:
    "Developer Advocate and Software Engineer specializing in building exceptional digital experiences, developer tooling, and technical education.",
  openGraph: {
    title: "Laniyan Abdul-Qawi — Developer Advocate & Software Engineer",
    description:
      "Developer Advocate and Software Engineer specializing in building exceptional digital experiences, developer tooling, and technical education.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col bg-background text-foreground antialiased selection:bg-neutral-900 selection:text-white dark:selection:bg-white dark:selection:text-neutral-900">
        <ThemeProvider>
          <Navbar />
          <main className="flex-1 pt-16 sm:pt-20">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
