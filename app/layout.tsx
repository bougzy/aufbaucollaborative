import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aufbau Collaborative | Architecture & Construction",
  description: "Aufbau Collaborative — Premium architecture and construction services in Port Harcourt, Nigeria. Building tomorrow's skylines today.",
  keywords: "architecture, construction, Port Harcourt, Nigeria, Aufbau Collaborative, design, building",
  openGraph: {
    title: "Aufbau Collaborative | Architecture & Construction",
    description: "Premium architecture and construction services in Port Harcourt, Nigeria.",
    url: "https://aufbaucollaborative.com",
    siteName: "Aufbau Collaborative",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400&family=Barlow:wght@300;400;500;600;700&family=Barlow+Condensed:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-full flex flex-col bg-[#0A0A0C] text-[#F5F0E8] antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
