import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Aurex Systems - Internal Login",
  description: "Secure internal staff access portal for Aurex Systems employees.",
  icons: {
    icon: "https://lh3.googleusercontent.com/aida-public/AB6AXuAtXWeTSogjhdb8j5pFq655dwErX3Gu6BS4CPWZE4wC-G8beG6pFjw4rzKOG9tdxzPOrMw9pXc7AEXqqZd--K9BizKYDScpxsFuJbASH8zizsj4sRwHwxVeXp46IxbQuBDTi426aB2XJ-_Bi_8n_HwCnZ39hLnxGi9IXxgamJ9YDV0VxcwGrv-NJcngPIHO2oChq6_W-XZWcqqwVeaEZH_nzxCHbK3gFoS501Wh33oht-u1uhTqqXkRfmfeMqU3iDitKsNTKgVOnyw",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.className} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
