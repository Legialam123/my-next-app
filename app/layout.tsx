import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import NavBar from "./_components/NarBav";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: { default: "My Next App", template: "%s | My Next App" },
  description: "Ứng dụng Next.js demo chuẩn SEO",
  openGraph: {
    title: "My Next App",
    type: "website",
    description: "Ứng dụng Next.js demo chuẩn SEO",
    url: "https://my-next-app.example.com",
    siteName: "My Next App",
    images: [
      {
        url: "https://my-next-app.example.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "My Next App Open Graph Image",
      },
    ],
  },
    twitter: {  
      card: "summary_large_image",
    },
    icons: {
      shortcut: "/favicon.ico",
    },
};

export default function RootLayout({children}: Readonly<{ children: React.ReactNode; }>) {
  return (
    <html lang="en">
      <body>
        <header><NavBar /></header>
        <main className="p-4">{children}</main>
      </body>
    </html> 
  );
}
