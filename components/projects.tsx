"use client"

import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { Link } from "@/i18n/navigation"
import Image from "next/image"
import { useTranslations } from "next-intl"

const projectData = [
  { id: "01", slug: "runffee", key: "runffee", logo: "/runffee/logo-runffee.png", tags: ["Angular", "Spring Boot", "Java 21", "PostgreSQL", "Strava API", "WebSockets", "JWT"], featured: true, year: "2025", github: "https://github.com/AndersonOlivos" },
  { id: "02", slug: "padelrank", key: "padelrank", logo: "/padelrank/logo-padelrank.png", tags: ["Symfony 8", "PHP 8.2", "MySQL", "Doctrine ORM", "Twig", "Tailwind"], featured: false, year: "2024", github: "https://github.com/AndersonOlivos" },
  { id: "03", slug: "buinsoft", key: "buinsoft", logo: "/buinsoft/logo-buinsoft.png", tags: ["AI Agents", "LLMs", "Claude API", "Automation", "Web Dev"], featured: false, year: "2026", github: null },
]

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  }),
}

const viewport = { once: true, margin: "-10%" }

export function Projects() {
  const t = useTranslations("projects")

  const featured = projectData.find((p) => p.featured)!
  const rest = projectData.filter((p) => !p.featured)

  return (
    <section id="work" className="px-6 md:px-12 lg:px-24 py-24 md:py-32 border-t border-border">
      <motion.div
        className="flex items-end justify-between mb-16 md:mb-24"
        variants={fadeUp}
        custom={0}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
      >
        <div>
          <span className="text-[10px] tracking-[0.35em] uppercase text-muted-foreground block mb-4">
            {t("sectionLabel")}
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl tracking-[0.02em] uppercase">
            {t("title")}
          </h2>
        </div>
        <span className="hidden md:block text-sm tracking-[0.15em] uppercase text-muted-foreground">
          {projectData.length} {t("countSuffix")}
        </span>
      </motion.div>

      {/* Featured */}
      <motion.article className="mb-24 md:mb-32" variants={fadeUp} custom={1} initial="hidden" whileInView="visible" viewport={viewport}>
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16">
          <Link href={`/projects/${featured.slug}`} className="aspect-[4/3] bg-muted relative group cursor-pointer overflow-hidden block">
            {featured.logo ? (
              <Image
                src={featured.logo}
                alt={`${featured.slug} logo`}
                fill
                className="object-cover group-hover:scale-[1.02] transition-transform duration-500 mix-blend-exclusion grayscale"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-8xl md:text-[10rem] font-light tracking-tighter text-muted-foreground/20 select-none">
                  {featured.id}
                </span>
              </div>
            )}
            <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/8 transition-colors duration-500" />
            <div className="absolute top-6 right-6">
              <div className="w-12 h-12 bg-accent flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <ArrowUpRight className="w-5 h-5" />
              </div>
            </div>
            <div className="absolute bottom-0 left-0 bg-accent px-4 py-2">
              <span className="text-[10px] tracking-[0.25em] uppercase font-medium text-accent-foreground">
                {t("featured")}
              </span>
            </div>
          </Link>

          <div className="flex flex-col justify-center">
            <div className="flex items-center gap-4 mb-6">
              <span className="text-[10px] tracking-[0.25em] uppercase text-muted-foreground">{featured.year}</span>
              <div className="h-px flex-1 bg-border" />
              <span className="text-[10px] tracking-[0.2em] uppercase bg-accent text-accent-foreground px-3 py-1">
                {t(`items.${featured.key}.role`)}
              </span>
            </div>
            <h3 className="text-4xl md:text-5xl lg:text-6xl tracking-[0.02em] uppercase mb-6">
              {featured.slug.toUpperCase()}
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-8 max-w-lg text-sm">
              {t(`items.${featured.key}.description`)}
            </p>
            <div className="flex flex-wrap gap-2 mb-8">
              {featured.tags.map((tag) => (
                <span key={tag} className="text-[10px] tracking-[0.12em] uppercase border border-border px-3 py-1.5 text-muted-foreground">
                  {tag}
                </span>
              ))}
            </div>
            <Link
              href={`/projects/${featured.slug}`}
              className="group inline-flex items-center gap-3 text-sm tracking-[0.2em] uppercase font-medium border-b border-foreground pb-0.5 hover:border-accent hover:text-accent transition-colors duration-200 w-fit"
            >
              {t("viewCaseStudy")}
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </div>
        </div>
      </motion.article>

      {/* Rest */}
      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        {rest.map((project, i) => (
          <motion.article key={project.id} className="group" variants={fadeUp} custom={i + 2} initial="hidden" whileInView="visible" viewport={viewport}>
            <Link href={`/projects/${project.slug}`} className="aspect-[4/3] bg-muted relative mb-6 overflow-hidden block">
              {project.logo ? (
                <Image
                  src={project.logo}
                  alt={`${project.slug} logo`}
                  fill
                  className="object-cover group-hover:scale-[1.02] transition-transform duration-500 grayscale"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-6xl md:text-7xl font-light tracking-tighter text-muted-foreground/20 select-none">
                    {project.id}
                  </span>
                </div>
              )}
              <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/8 transition-colors duration-500" />
              <div className="absolute top-4 right-4">
                <div className="w-10 h-10 bg-accent flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
            </Link>
            <div className="flex items-center gap-4 mb-4">
              <span className="text-[10px] tracking-[0.25em] uppercase text-muted-foreground">{project.year}</span>
              <div className="h-px flex-1 bg-border" />
              <span className="text-[10px] tracking-[0.15em] uppercase text-muted-foreground">
                {t(`items.${project.key}.role`)}
              </span>
            </div>
            <h3 className="text-2xl md:text-3xl tracking-[0.02em] uppercase mb-4 group-hover:text-accent transition-colors duration-200">
              {project.slug.toUpperCase()}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              {t(`items.${project.key}.description`)}
            </p>
            <div className="flex flex-wrap gap-2">
              {project.tags.slice(0, 4).map((tag) => (
                <span key={tag} className="text-[10px] tracking-[0.12em] uppercase text-muted-foreground">
                  {tag}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
