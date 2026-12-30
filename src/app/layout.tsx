import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { AmbientMusicPlayer } from "@/components/AmbientMusicPlayer";
import { COMPANY_INFO } from "@/data/site";

export const metadata: Metadata = {
  metadataBase: new URL("https://buildwithvision.in"),
  title: {
    default: `${COMPANY_INFO.name} | ${COMPANY_INFO.tagline}`,
    template: `%s | ${COMPANY_INFO.name}`,
  },
  description:
    "Build With Vision Software Solutions is a website development company, web application development, custom software development, and SaaS development studio in India helping startups and businesses grow.",
  keywords: [
    "Build With Vision Software Solutions",
    "Website Development Company",
    "Web Application Development",
    "Custom Software Development",
    "SaaS Development",
    "Website Developers in India",
    "E-commerce Development",
    "UI/UX Design",
  ],
  authors: [{ name: COMPANY_INFO.name }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: COMPANY_INFO.name,
    title: `${COMPANY_INFO.name} — ${COMPANY_INFO.tagline}`,
    description:
      "Turning Your Vision Into Powerful Digital Solutions. Custom websites, web applications, SaaS platforms, and software solutions.",
    images: [
      {
        url: COMPANY_INFO.logoPath,
        width: 1024,
        height: 1024,
        alt: `${COMPANY_INFO.name} Logo`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${COMPANY_INFO.name} — ${COMPANY_INFO.tagline}`,
    description:
      "We transform ideas into innovative websites, web applications and software solutions that help businesses grow.",
    images: [COMPANY_INFO.logoPath],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-[#030712] text-slate-50 selection:bg-blue-600/40 selection:text-white">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <AmbientMusicPlayer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
