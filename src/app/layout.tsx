import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ZIAULHAIRPORT | Luxury Hair Artistry & Grooming",
  description: "Experience the pinnacle of luxury grooming and styling at ZIAULHAIRPORT. A minimalist sanctuary in Sector 4, Bokaro, where meticulous detail meets serene design.",
  keywords: ["Ziaulhairport", "Luxury Hair Artistry", "Bokaro Hair Salon", "Prestige Grooming", "Hair Styling", "Master Cutting", "Artistic Coloring"],
  openGraph: {
    title: "ZIAULHAIRPORT | Luxury Hair Artistry & Grooming",
    description: "Experience the pinnacle of luxury grooming and styling in a minimalist sanctuary where meticulous detail meets serene design.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth" suppressHydrationWarning>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
