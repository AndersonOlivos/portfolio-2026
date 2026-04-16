import { setRequestLocale } from "next-intl/server"
import { Hero } from "@/components/hero"
import { Experience } from "@/components/experience"
import { Projects } from "@/components/projects"
import { Skills } from "@/components/skills"
import { BeyondCode } from "@/components/beyond-code"
import { Footer } from "@/components/footer"

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)

  return (
    <main className="min-h-screen">
      <Hero />
      <Projects />
      <Experience />
      <Skills />
      <BeyondCode />
      <Footer />
    </main>
  )
}
