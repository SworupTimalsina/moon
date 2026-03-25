import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: "Moon Technology",
  description: "Premium digital agency website for Moon Technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-[#f5f5f3] text-black antialiased">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}