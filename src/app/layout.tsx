import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "Dynamix Commissioning | Industrial Commissioning Services",
    template: "%s | Dynamix Commissioning",
  },
  description: "End-to-end commissioning management services for oil & gas, mining, LNG, and industrial projects. From construction to operations - seamless handover.",
  keywords: ["commissioning", "oil and gas", "mining", "LNG", "industrial", "mechanical completion", "RFSU", "project management"],
  authors: [{ name: "Dynamix Commissioning" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Dynamix Commissioning",
    title: "Dynamix Commissioning | Industrial Commissioning Services",
    description: "End-to-end commissioning management services for large-scale industrial projects.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dynamix Commissioning",
    description: "End-to-end commissioning management services for large-scale industrial projects.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased font-sans">
        <Header />
        <main className="pt-16">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
