
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "WEBNEX | Professional Website Development",
    template: "%s | WEBNEX",
  },
  description:
    "WEBNEX creates modern, responsive and professional websites for businesses, startups and individuals. Build your digital presence with WEBNEX.",
  applicationName: "WEBNEX",
  keywords: [
    "WEBNEX",
    "website development",
    "web design",
    "business websites",
    "website developer",
    "landing page development",
    "responsive websites",
    "e-commerce websites",
  ],
  authors: [{ name: "WEBNEX" }],
  creator: "WEBNEX",
  publisher: "WEBNEX",
  openGraph: {
    title: "WEBNEX | Your Business. Our Digital Solutions.",
    description:
      "Modern websites and digital solutions to help your business grow online.",
    siteName: "WEBNEX",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "WEBNEX | Professional Website Development",
    description:
      "We build modern, responsive websites for businesses and startups.",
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
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
