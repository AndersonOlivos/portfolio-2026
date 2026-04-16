"use client"

import { motion } from "framer-motion"
import { useTranslations } from "next-intl"

const experienceData = [
  { id: "01", key: "buinsoft", company: "BUINSOFT TECHNOLOGY", period: "Mar 2026 — Present", tags: ["AI Agents", "LLMs", "Claude API", "Automation", "Web Dev"], highlight: true },
  { id: "02", key: "scalpers", company: "SCALPERS", period: "Mar 2024 — Sep 2024", tags: ["Odoo", "ERP Systems", "Hardware Support", "Technical Support", "E-commerce"], highlight: false },
  { id: "03", key: "nh", company: "NH HOTELS & RESORTS", period: "Oct 2021 — Mar 2026", tags: ["Team Coordination", "Customer Relations", "High-pressure Environments"], highlight: false },
]

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
}

const viewport = { once: true, margin: "-10%" }

export function Experience() {
  const t = useTranslations("experience")

  return (
    <section id="experience" className="px-6 md:px-12 lg:px-24 py-24 md:py-32 border-t border-border">
      <motion.div
        className="flex items-end justify-between mb-16 md:mb-24"
        variants={fadeUp}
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
          {experienceData.length} {t("countSuffix")}
        </span>
      </motion.div>

      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-px bg-border hidden md:block" />
        <div className="space-y-0">
          {experienceData.map((exp, i) => (
            <motion.article
              key={exp.id}
              className="relative grid md:grid-cols-[240px_1fr] gap-8 md:gap-16 py-12 md:py-16 border-b border-border last:border-b-0 group"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
              transition={{ delay: i * 0.15 }}
            >
              <div className="absolute left-0 top-14 w-2.5 h-2.5 -translate-x-[5px] bg-background border border-border group-hover:bg-accent group-hover:border-accent transition-colors duration-300 hidden md:block" />

              <div className="md:pl-8">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground">
                    {exp.period}
                  </span>
                  {exp.highlight && (
                    <span className="text-[10px] tracking-[0.2em] uppercase bg-accent text-accent-foreground px-2 py-0.5">
                      {t("current")}
                    </span>
                  )}
                </div>
                <p className="text-xs tracking-[0.15em] uppercase text-muted-foreground leading-relaxed">
                  {t(`jobs.${exp.key}.location`)}
                  <br />
                  {t(`jobs.${exp.key}.type`)}
                </p>
              </div>

              <div>
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <span className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground block mb-1">
                      {t(`jobs.${exp.key}.role`)}
                    </span>
                    <h3 className="text-2xl md:text-3xl lg:text-4xl tracking-[0.02em] uppercase group-hover:text-accent transition-colors duration-300">
                      {exp.company}
                    </h3>
                  </div>
                  <span className="text-xs tracking-[0.2em] uppercase text-border font-light mt-2 shrink-0">
                    {exp.id}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed max-w-xl mb-6">
                  {t(`jobs.${exp.key}.description`)}
                </p>
                <div className="flex flex-wrap gap-2">
                  {exp.tags.map((tag) => (
                    <span key={tag} className="text-[10px] tracking-[0.15em] uppercase border border-border px-2.5 py-1 text-muted-foreground group-hover:border-accent/40 transition-colors duration-300">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
