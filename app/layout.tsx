import type React from "react";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../styles/globals.css";

import { ThemeProvider } from "@/components/shared/theme-provider";
import { Analytics } from "@vercel/analytics/next";
import { Toaster } from "sonner";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist-sans" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://dipanshuchoksi.dev"),
  title: "Dipanshu Choksi | Backend & AI Software Engineer",
  authors: [
    {
      name: "Dipanshu Choksi",
    },
  ],
  creator: "Dipanshu Choksi",
  description: "Software engineer showcasing projects and expertise",
  keywords: [
    "Next.js",
    "React",
    "Tailwind CSS",
    "Tailwind",
    "Server Components",
    "JavaScript",
    "TypeScript",
    "JSX",
    "TSX",
    "JS",
    "Node.js",
  ],
  openGraph: {
    description: "Software engineer showcasing projects and expertise",
    locale: "en_US",
    siteName: "Dipanshu Choksi",
    title: "Dipanshu Choksi",
    type: "website",
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <body className="font-sans antialiased relative">
        <ThemeProvider attribute={"class"} defaultTheme="system" enableSystem>
          {children}
          <Toaster
            position="bottom-right"
            toastOptions={{
              classNames: {
                toast:
                  "bg-card text-foreground border border-border shadow-xl backdrop-blur-md",
                description: "text-muted-foreground",
              },
            }}
          />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
