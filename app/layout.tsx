import type { Metadata } from "next";
import "./globals.css";
import { Inter, Vazirmatn } from "next/font/google";
import { AppProviders } from "@/components/providers";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { defaultMetadata } from "@/lib/seo";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap"
});

const vazirmatn = Vazirmatn({
  subsets: ["arabic"],
  variable: "--font-persian",
  display: "swap"
});

export const metadata: Metadata = defaultMetadata();

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${vazirmatn.variable} antialiased`}>
        <AppProviders>
          <Header />
          <main className="container space-y-20 py-16">{children}</main>
          <Footer />
        </AppProviders>
      </body>
    </html>
  );
}
