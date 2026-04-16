import { NextIntlClientProvider } from "next-intl"
import { setRequestLocale } from "next-intl/server"
import { SmoothScroll } from "@/components/smooth-scroll"
import { HtmlLang } from "@/components/html-lang"
import { notFound } from "next/navigation"
import { routing } from "@/i18n/routing"

export function generateStaticParams() {
  return [{ locale: "en" }, { locale: "es" }]
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params

  if (!routing.locales.includes(locale as "en" | "es")) {
    notFound()
  }

  setRequestLocale(locale)

  const messages = (await import(`../../messages/${locale}.json`)).default

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <HtmlLang />
      <SmoothScroll>{children}</SmoothScroll>
    </NextIntlClientProvider>
  )
}
