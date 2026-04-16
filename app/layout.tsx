import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const geist = Geist({ subsets: ["latin"], variable: "--font-geist-sans", display: "swap" })
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" })

export const metadata: Metadata = {
  title: "Anderson Olivos Gamarra | Developer & Data Science Student",
  description:
    "Software builder specializing in AI-assisted development and data-driven architecture. Based in Prague, Czechia.",
  icons: {
    icon: [{ url: "/logoPortfolio.svg", type: "image/svg+xml" }],
  },
  openGraph: {
    title: "Anderson Olivos Gamarra | Developer & Data Science Student",
    description:
      "Software builder specializing in AI-assisted development and data-driven architecture. Based in Prague, Czechia.",
    url: "https://anderolivos.com",
    siteName: "Anderson Olivos Gamarra",
    images: [
      {
        url: "https://anderolivos.com/preview.png",
        width: 1200,
        height: 630,
        alt: "Anderson Olivos Gamarra | Developer & Data Science Student",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Anderson Olivos Gamarra | Developer & Data Science Student",
    description:
      "Software builder specializing in AI-assisted development and data-driven architecture. Based in Prague, Czechia.",
    images: ["https://anderolivos.com/preview.png"],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html suppressHydrationWarning className={`${geist.variable} ${geistMono.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}
