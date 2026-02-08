import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Bucephalo | Conquering Complexity Through AI & Automation",
  description: "Like Alexander taming the untameable Bucephalus, we conquer the complexity that others fear. AI integration, workflow automation, and SaaS development.",
  keywords: ["AI", "automation", "consulting", "SaaS", "workflow", "document processing", "Bucephalo"],
  openGraph: {
    title: "Bucephalo | Conquering Complexity",
    description: "We turn you toward the sun. AI integration, workflow automation, and SaaS development.",
    url: "https://bucephalo.com",
    siteName: "Bucephalo",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bucephalo | Conquering Complexity",
    description: "We turn you toward the sun. AI integration, workflow automation, and SaaS development.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
