import { pageMetadata } from "@/lib/metadata";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { LangProvider } from "@/context/LangContext";
import "./globals.css";

export const metadata = pageMetadata({
  path: "",
  title: "Junkai Huang — Robotics & Embodied AI",
  description: "Engineering projects and research by Junkai Huang in robotics, embedded systems and embodied AI.",
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${GeistSans.variable} ${GeistMono.variable} dark antialiased`}>
      <body className="min-h-screen flex flex-col font-sans">
        <LangProvider>
          <Navbar />
          <div className="flex-1">{children}</div>
          <Footer />
        </LangProvider>
      </body>
    </html>
  );
}
