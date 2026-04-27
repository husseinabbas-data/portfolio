import type { Metadata } from "next";
import { Sora, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ELHUSSEIN MOSTAFA | Financial Data Analyst",
  description:
    "Financial Data Analyst specializing in Business Intelligence, Supply Chain Analytics, and Credit Risk Analysis. Turning complex data into actionable business decisions.",
  keywords: [
    "Data Analyst",
    "Business Intelligence",
    "Financial Analysis",
    "Power BI",
    "Python",
    "SQL",
    "ELHUSSEIN MOSTAFA",
  ],
  metadataBase: new URL("https://elhussein.vercel.app"),
  openGraph: {
    title: "ELHUSSEIN MOSTAFA | Financial Data Analyst",
    description:
      "Financial Data Analyst specializing in BI, Supply Chain Analytics, and Credit Risk Analysis.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "ELHUSSEIN MOSTAFA | Financial Data Analyst",
    description:
      "Financial Data Analyst specializing in BI, Supply Chain Analytics, and Credit Risk Analysis.",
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
      className={`${sora.variable} ${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
