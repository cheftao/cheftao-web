import type { Metadata } from "next";
import { Playfair_Display, Inter, Noto_Serif_SC } from "next/font/google";
import CursorDot from "@/components/CursorDot";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const notoSerifSC = Noto_Serif_SC({
  variable: "--font-noto-zh",
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  subsets: ["chinese-simplified"] as any,
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Tao", template: "%s — Tao" },
  description: "Writing, photography, and things I make.",
  openGraph: {
    title: "Tao",
    description: "Writing, photography, and things I make.",
    url: "https://cheftao.com",
    siteName: "Tao",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} ${notoSerifSC.variable}`}
    >
      <body className="flex min-h-dvh flex-col">
        <CursorDot />
        {children}
      </body>
    </html>
  );
}
