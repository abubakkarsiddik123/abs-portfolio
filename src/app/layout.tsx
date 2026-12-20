import type { Metadata } from "next";
import { Poppins, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/sections/Navbar";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-poppins",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["600"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title: "Abu Bakkar Siddik | Full Stack Web Developer",
  description:
    "Full Stack Web Developer building modern web applications with React, Next.js, Node.js and Express.js. Currently exploring Backend Engineering, PostgreSQL and Database Engineering.",
  keywords: [
    "Full Stack Web Developer",
    "React",
    "Next.js",
    "Node.js",
    "Express.js",
    "TypeScript",
    "PostgreSQL",
    "Backend Engineering",
    "Portfolio",
  ],
  authors: [{ name: "Abu Bakkar Siddik" }],
  icons: {
    icon: "/bannarlogo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>

      <body
        className={`${poppins.variable} ${inter.variable} ${jetbrainsMono.variable} antialiased`}
      >
        <SmoothScroll>
          <Navbar />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
