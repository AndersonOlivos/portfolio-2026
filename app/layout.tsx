import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const geist = Geist({ subsets: ["latin"], variable: "--font-geist-sans", display: "swap" })
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" })

export const metadata: Metadata = {
  metadataBase: new URL("https://anderolivos.es"),
  title: "Anderson Olivos Gamarra | Developer & Data Science Student",
  description:
    "Junior software developer and Data Science student at UOC. Based in Seville, Spain.",
  icons: {
    icon: [{ url: "/logoPortfolio.svg", type: "image/svg+xml" }],
  },
  openGraph: {
    title: "Anderson Olivos Gamarra | Developer & Data Science Student",
    description:
      "Junior software developer and Data Science student at UOC. Based in Seville, Spain.",
    url: "https://anderolivos.es",
    siteName: "Anderson Olivos Gamarra",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Anderson Olivos Gamarra | Developer & Data Science Student",
    description:
      "Junior software developer and Data Science student at UOC. Based in Seville, Spain.",
    images: ["/opengraph-image.png"],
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
