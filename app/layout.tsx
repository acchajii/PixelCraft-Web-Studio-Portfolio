import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PixelCraft Web Studio — Thoughtful websites that move businesses forward",
  description: "Independent web design and development studio crafting distinctive websites, digital experiences and useful web applications.",
  keywords: ["web design", "web development", "PixelCraft", "Pune", "Next.js"],
  metadataBase: new URL("https://pixel-craft-web.onrender.com"),
  openGraph: {
    title: "PixelCraft Web Studio",
    description: "Thoughtful websites. Meaningful digital experiences.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
