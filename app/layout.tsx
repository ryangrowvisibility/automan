import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";

const nunito = Nunito({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Automan | Franklin Blvd Auto Repair & U-Haul — Honest Since 1998",
  description:
    "Automan on Franklin Boulevard in South Sacramento: full-service auto repair and an authorized U-Haul dealer, owned by David Chau since 1998. Honest diagnoses, fair prices, 27 years of telling drivers the truth.",
  openGraph: {
    title: "Automan | South Sacramento Auto Repair & U-Haul",
    description:
      "27 years under one owner on Franklin Blvd. Honest auto repair that has saved customers thousands — plus an authorized U-Haul dealership next door.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${nunito.variable} antialiased`}>
      <body className="min-h-[100dvh] flex flex-col">{children}</body>
    </html>
  );
}
