import type { Metadata } from "next";
import { Michroma, Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk"
});

const michroma = Michroma({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-michroma"
});

export const metadata: Metadata = {
  title: "ViralHooks AI | Sci-Fi TikTok Hook Generator",
  description:
    "ViralHooks AI converts your landing page into 100 hyper-native TikTok hook ideas in minutes using adaptive AI and resilient automation.",
  openGraph: {
    title: "ViralHooks AI",
    description:
      "Transform your product website into 100 hyper-native TikTok hook concepts with sci-fi grade orchestration.",
    url: "https://agentic-1c115698.vercel.app",
    siteName: "ViralHooks AI",
    images: [
      {
        url: "https://agentic-1c115698.vercel.app/og.jpg",
        width: 1200,
        height: 630,
        alt: "ViralHooks AI - Generate TikTok Hook Libraries"
      }
    ],
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "ViralHooks AI",
    description:
      "Generate 100 platform-native TikTok hooks by analyzing your product site with ViralHooks AI.",
    creator: "@viralhooksaix"
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${michroma.variable}`}>
      <body className="bg-nebula-100 text-white antialiased">{children}</body>
    </html>
  );
}
