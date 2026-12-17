import type { Metadata } from "next";
import localFont from "next/font/local";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { getSiteUrl } from "@/lib/site-url";
import "./globals.css";

const geistSans = localFont({ src: "./fonts/geist-latin.woff2", variable: "--font-geist-sans" });
const geistMono = localFont({ src: "./fonts/geist-mono-latin.woff2", variable: "--font-geist-mono" });

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: { default: "Bank Exam Preparation", template: "%s | BankPrep" },
  description:
    "A learning platform for Bangladesh Bank and Combined Bank exam candidates.",
  applicationName: "BankPrep",
  openGraph: {
    type: "website",
    siteName: "BankPrep",
    title: "Bank Exam Preparation",
    description: "A learning platform for Bangladesh Bank and Combined Bank exam candidates.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          <a className="skip-link" href="#main-content">Skip to content</a>
          <div className="flex min-h-screen flex-col" id="main-content" tabIndex={-1}>{children}</div>
        </ThemeProvider>
      </body>
    </html>
  );
}
