import type React from "react";
import type { Metadata } from "next";
import { DM_Sans, Lora } from "next/font/google";
import "../styles/globals.css";

import { ThemeProvider } from "@/components/theme-provider";
import { Analytics } from "@vercel/analytics/next";
import { Toaster } from "sonner";

const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans" });
const lora = Lora({ subsets: ["latin"], variable: "--font-lora" });

export const metadata: Metadata = {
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
    <html
      lang="en"
      className={`${dmSans.variable} ${lora.variable} bg-background`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased relative">
        <ThemeProvider attribute={"class"} defaultTheme="system" enableSystem>
          {children}
          <Toaster
            position="bottom-right"
            toastOptions={{
              classNames: {
                toast: "bg-card text-foreground border border-border shadow-xl backdrop-blur-md",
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
