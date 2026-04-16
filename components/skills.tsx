"use client"

import { motion } from "framer-motion"
import { useTranslations } from "next-intl"

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  }),
}

const viewport = { once: true, margin: "-10%" }

export function Skills() {
  const t = useTranslations("skills")

  const hardSkills = t.raw("hardSkills") as string[]
  const softSkills = t.raw("softSkills") as string[]
  const education = t.raw("education") as { degree: string; institution: string; year: string; note: string; honor: boolean; current: boolean }[]
  const languages = t.raw("languages") as { name: string; level: string }[]
  const stats = t.raw("stats") as { value: string; label: string }[]

  return (
    <section id="about" className="px-6 md:px-12 lg:px-24 py-24 md:py-32 border-t border-border">
      <motion.div className="mb-16 md:mb-24" variants={fadeUp} custom={0} initial="hidden" whileInView="visible" viewport={viewport}>
        <span className="text-[10px] tracking-[0.35em] uppercase text-muted-foreground block mb-4">
          {t("sectionLabel")}
        </span>
        <h2 className="text-3xl md:text-4xl lg:text-5xl tracking-[0.02em] uppercase">
          {t("title")}
        </h2>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-16 lg:gap-24">
        {/* Hard Skills + Languages */}
        <motion.div variants={fadeUp} custom={1} initial="hidden" whileInView="visible" viewport={viewport}>
          <h3 className="text-[10px] tracking-[0.35em] uppercase text-muted-foreground mb-8 border-b border-border pb-4">
            {t("hardSkillsLabel")}
          </h3>
          <ul className="space-y-0">
            {hardSkills.map((skill, i) => (
              <motion.li key={skill} className="flex items-center justify-between py-3 border-b border-border/50 group" custom={i + 2} variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewport}>
                <span className="text-sm tracking-[0.02em] group-hover:text-accent transition-colors duration-200">{skill}</span>
                <div className="w-1.5 h-1.5 bg-border group-hover:bg-accent transition-colors duration-200 shrink-0" />
              </motion.li>
            ))}
          </ul>

          <h3 className="text-[10px] tracking-[0.35em] uppercase text-muted-foreground mt-12 mb-8 border-b border-border pb-4">
            {t("languagesLabel")}
          </h3>
          <ul className="space-y-0">
            {languages.map((lang, i) => (
              <motion.li key={lang.name} className="flex items-center justify-between py-3 border-b border-border/50" custom={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewport}>
                <span className="text-sm">{lang.name}</span>
                <span className="text-[10px] tracking-[0.15em] uppercase text-muted-foreground">{lang.level}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Soft Skills + Beyond Code */}
        <motion.div variants={fadeUp} custom={2} initial="hidden" whileInView="visible" viewport={viewport}>
          <h3 className="text-[10px] tracking-[0.35em] uppercase text-muted-foreground mb-8 border-b border-border pb-4">
            {t("softSkillsLabel")}
          </h3>
          <ul className="space-y-0 mb-12">
            {softSkills.map((skill, i) => (
              <motion.li key={skill} className="flex items-center justify-between py-3 border-b border-border/50 group" custom={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewport}>
                <span className="text-sm tracking-[0.02em] group-hover:text-accent transition-colors duration-200">{skill}</span>
                <div className="w-1.5 h-1.5 bg-border group-hover:bg-accent transition-colors duration-200 shrink-0" />
              </motion.li>
            ))}
          </ul>

        </motion.div>

        {/* Education + Stats */}
        <motion.div variants={fadeUp} custom={3} initial="hidden" whileInView="visible" viewport={viewport}>
          <h3 className="text-[10px] tracking-[0.35em] uppercase text-muted-foreground mb-8 border-b border-border pb-4">
            {t("educationLabel")}
          </h3>
          <div className="space-y-0">
            {education.map((edu, i) => (
              <motion.div key={edu.degree} className="py-6 border-b border-border/50 group" custom={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewport}>
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h4 className="text-sm leading-snug tracking-[0.02em] group-hover:text-accent transition-colors duration-200 flex-1">
                    {edu.degree}
                  </h4>
                  {edu.current && (
                    <span className="text-[9px] tracking-[0.2em] uppercase text-muted-foreground border border-border/60 px-1.5 py-0.5 shrink-0">
                      {t("active")}
                    </span>
                  )}
                </div>
                <p className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground mb-3">
                  {edu.institution}<br />{edu.year}
                </p>
                {edu.honor ? (
                  <span className="inline-block text-[10px] tracking-[0.2em] uppercase bg-accent text-accent-foreground px-2.5 py-1 font-medium">
                    {edu.note}
                  </span>
                ) : edu.current ? (
                  <span className="text-[10px] tracking-[0.15em] uppercase text-muted-foreground">{edu.note}</span>
                ) : null}
              </motion.div>
            ))}
          </div>

          <div className="mt-12 grid grid-cols-2 gap-3">
            {stats.map((stat, i) => (
              <motion.div key={stat.label} className="border border-border p-4 group hover:border-accent transition-colors duration-300" custom={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewport}>
                <span className="block text-2xl font-light tracking-[-0.02em] group-hover:text-accent transition-colors duration-300">
                  {stat.value}
                </span>
                <span className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground">{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
