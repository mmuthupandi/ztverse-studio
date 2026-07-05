import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import ClickSpark from "@/components/ClickSpark";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  title: "ZTverse Studios — Beyond Ideas. Beyond Limits.",
  description:
    "ZTverse Studios is a technology and digital product company building websites, applications, games, and innovative digital experiences for the future.",
  metadataBase: new URL("https://ztverse.in"),
  openGraph: {
    title: "ZTverse Studios",
    description: "Beyond Ideas. Beyond Limits.",
    url: "https://ztverse.in",
    siteName: "ZTverse Studios",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrains.variable}`}>
      <body className="font-body antialiased bg-bg text-ink">
        <SmoothScroll>
          <ClickSpark
            sparkColor="#7C6BFF"
            sparkSize={12}
            sparkRadius={20}
            sparkCount={10}
            duration={500}
          >
            {children}
          </ClickSpark>
        </SmoothScroll>
      </body>
    </html>
  );
}
