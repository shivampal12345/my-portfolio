import type { Metadata } from "next";
import { Poppins, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Particles from "@/components/Particles";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Shivam Pal - Full Stack Developer",
  description: "Portfolio of Shivam Pal, a passionate full stack developer specializing in React, Next.js, and Three.js. Explore my projects and get in touch.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://example.com"),
  openGraph: {
    title: "Shivam Pal - Full Stack Developer",
    description:
      "Portfolio of Shivam Pal, a passionate full stack developer specializing in React, Next.js, and Three.js.",
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://example.com",
    siteName: "Shivam Portfolio",
    type: "website",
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
      className={`${poppins.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="animated-bg text-white">
        <Particles />
        {children}
      </body>
    </html>
  );
}
