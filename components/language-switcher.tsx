"use client"

import { useLocale } from "next-intl"
import { useRouter, usePathname } from "@/i18n/navigation"
import { useTransition } from "react"

export function LanguageSwitcher() {
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()
  const [isPending, startTransition] = useTransition()

  const target = locale === "en" ? "es" : "en"

  function handleSwitch() {
    startTransition(() => {
      router.replace(pathname, { locale: target })
    })
  }

  return (
    <button
      onClick={handleSwitch}
      disabled={isPending}
      className="text-sm tracking-[0.2em] uppercase text-muted-foreground hover:text-accent transition-colors duration-200 disabled:opacity-40"
      aria-label={`Switch to ${target === "en" ? "English" : "Spanish"}`}
    >
      {target.toUpperCase()}
    </button>
  )
}
