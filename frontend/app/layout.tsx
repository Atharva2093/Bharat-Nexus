import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BharatNexus - Construction Inspection AI",
  description: "AI-powered construction site inspection and compliance analysis",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased bg-gray-50">
        {children}
      </body>
    </html>
  );
}
