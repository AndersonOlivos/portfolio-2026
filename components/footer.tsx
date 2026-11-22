"use client"

import { ArrowUpRight, Download, Github, Linkedin, Mail } from "lucide-react"
import { useLocale, useTranslations } from "next-intl"
import { motion } from "framer-motion"

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  }),
}

const viewport = { once: true, margin: "-8%" }

export function Footer() {
  const t = useTranslations("footer")
  const cvLanguage = useLocale() === "es" ? "es" : "en"

  return (
    <footer id="contact" className="px-6 md:px-12 lg:px-24 py-24 md:py-32 border-t border-border">
      <motion.div
        className="mb-24 md:mb-32"
        variants={fadeUp}
        custom={0}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
      >
        <span className="text-[10px] tracking-[0.35em] uppercase text-muted-foreground block mb-6">
          {t("sectionLabel")}
        </span>
        <h2 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl tracking-[0.01em] uppercase leading-[1.05] mb-10 max-w-4xl">
          {t("headlinePre")}{" "}
          <span className="text-accent">{t("headlineAccent")}</span>{" "}
          {t("headlinePost")}
        </h2>
        <div className="flex flex-wrap gap-4">
          <a
            href="mailto:anderolivosg@gmail.com"
            className="group inline-flex items-center gap-4 bg-foreground text-background px-8 py-4 text-sm tracking-[0.2em] uppercase font-medium hover:bg-accent hover:text-accent-foreground transition-colors duration-200"
          >
            {t("cta")}
            <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>
          <a
            href={`/cv/OlivosGamarraAnderson_${cvLanguage}.pdf`}
            download
            className="group inline-flex items-center gap-3 border border-border px-8 py-4 text-sm tracking-[0.2em] uppercase font-medium hover:border-accent hover:text-accent transition-colors duration-200"
          >
            {t("downloadCv")}
            <Download className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5" />
          </a>
        </div>
      </motion.div>

      <motion.div
        className="grid md:grid-cols-3 gap-12 mb-16"
        variants={fadeUp}
        custom={0.1}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
      >
        <div>
          <h3 className="text-[10px] tracking-[0.35em] uppercase text-muted-foreground mb-6">{t("contactLabel")}</h3>
          <ul className="space-y-3">
            <li>
              <a href="mailto:anderolivosg@gmail.com" className="text-sm hover:text-accent transition-colors duration-200 inline-flex items-center gap-2">
                <Mail className="w-4 h-4 shrink-0" />
                anderolivosg@gmail.com
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="text-[10px] tracking-[0.35em] uppercase text-muted-foreground mb-6">{t("socialLabel")}</h3>
          <ul className="space-y-3">
            <li>
              <a href="https://github.com/AndersonOlivos" target="_blank" rel="noopener noreferrer" className="text-sm hover:text-accent transition-colors duration-200 inline-flex items-center gap-2">
                <Github className="w-4 h-4 shrink-0" />
                GitHub (AndersonOlivos)
              </a>
            </li>
            <li>
              <a href="https://linkedin.com/in/andersonolivos" target="_blank" rel="noopener noreferrer" className="text-sm hover:text-accent transition-colors duration-200 inline-flex items-center gap-2">
                <Linkedin className="w-4 h-4 shrink-0" />
                LinkedIn
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="text-[10px] tracking-[0.35em] uppercase text-muted-foreground mb-6">{t("cvLabel")}</h3>
          <ul className="space-y-3">
            <li>
              <a href="/cv/OlivosGamarraAnderson_en.pdf" download className="text-sm hover:text-accent transition-colors duration-200 inline-flex items-center gap-2">
                <Download className="w-4 h-4 shrink-0" />
                {t("cvEn")}
              </a>
            </li>
            <li>
              <a href="/cv/OlivosGamarraAnderson_es.pdf" download className="text-sm hover:text-accent transition-colors duration-200 inline-flex items-center gap-2">
                <Download className="w-4 h-4 shrink-0" />
                {t("cvEs")}
              </a>
            </li>
          </ul>
        </div>
      </motion.div>

      <motion.div
        className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-border"
        variants={fadeUp}
        custom={0.2}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
      >
        <span className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
          © {new Date().getFullYear()} Anderson Olivos Gamarra · {t("location")}
        </span>
        <span className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
          {t("builtWith")}
        </span>
      </motion.div>
    </footer>
  )
}
