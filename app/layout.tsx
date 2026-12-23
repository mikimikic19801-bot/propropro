import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sportska Analiza Pro",
  description: "Analiza sportskih mečeva bez API ključa",
  manifest: "/manifest.json",
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 128 128'%3E%3Crect width='128' height='128' rx='28' fill='%230b0f19'/%3E%3Crect x='22' y='66' width='22' height='38' rx='7' fill='%2338bdf8'/%3E%3Crect x='53' y='44' width='22' height='60' rx='7' fill='%2338bdf8'/%3E%3Crect x='84' y='24' width='22' height='80' rx='7' fill='%23a78bfa'/%3E%3C/svg%3E"
  }
};

export const viewport: Viewport = {
  themeColor: "#0b0f19"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sr" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
