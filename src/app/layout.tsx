import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Anuj Singh | Cybersecurity & Software Engineering Portfolio",
  description: "Portfolio of Anuj Singh, a Cybersecurity and Software Engineering Student. Explored in secure backend systems, cryptographic algorithms, dynamic web dashboards, and competitive programming.",
  keywords: ["Anuj Singh", "Cybersecurity Student", "Software Engineering Student", "Backend Developer", "LeetCode Solutions", "ResolveIt", "SAISE"],
  authors: [{ name: "Anuj Singh" }],
  openGraph: {
    title: "Anuj Singh | Cybersecurity & Software Engineering Portfolio",
    description: "Portfolio of Anuj Singh, a Cybersecurity and Software Engineering Student. Explored in secure backend systems, cryptographic algorithms, dynamic web dashboards, and competitive programming.",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-cyber-bg text-cyber-text-primary selection:bg-cyber-primary/30 selection:text-white font-sans">
        {children}
      </body>
    </html>
  );
}
