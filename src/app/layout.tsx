import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AppLayout } from "@/components/layout";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Adaptivin - Smart Learning Platform",
  description: "Platform pembelajaran adaptif untuk guru, siswa, dan orang tua",
  keywords: "pembelajaran, pendidikan, quiz, tugas, siswa, guru, orang tua",
  authors: [{ name: "Adaptivin Team" }],
  openGraph: {
    title: "Adaptivin - Smart Learning Platform",
    description: "Platform pembelajaran adaptif untuk guru, siswa, dan orang tua",
    type: "website",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <AppLayout>
          {children}
        </AppLayout>
      </body>
    </html>
  );
}
