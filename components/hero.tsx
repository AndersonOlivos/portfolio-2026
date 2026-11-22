"use client"

import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import { ArrowDownRight, MapPin } from "lucide-react"
import { useTranslations } from "next-intl"
import { LanguageSwitcher } from "@/components/language-switcher"
import { MobileMenu } from "@/components/mobile-menu"

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  }),
}

export function Hero() {
  const t = useTranslations()
  const imgRef = useRef<HTMLImageElement>(null)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (imgRef.current && window.innerWidth >= 1024) {
        const y = window.scrollY * 0.15
        imgRef.current.style.transform = `translateY(${y}px)`
      } else if (imgRef.current) {
        imgRef.current.style.transform = "none"
      }
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <>
      {/* Fixed navbar */}
      <motion.header
        className="fixed top-0 left-0 right-0 z-40 px-6 md:px-12 lg:px-24 py-5 flex items-center justify-between bg-background/90 backdrop-blur-md border-b border-border"
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
      >
        <span className="text-sm tracking-[0.2em] uppercase font-medium">
          Anderson Olivos
        </span>
        <nav className="hidden md:flex items-center gap-10">
          {(["work", "experience", "about", "beyond"] as const).map((key) => (
            <a
              key={key}
              href={`#${key}`}
              className="text-sm tracking-[0.15em] uppercase hover:text-accent transition-colors duration-200"
            >
              {t(`nav.${key}`)}
            </a>
          ))}
          <LanguageSwitcher />
          <a
            href="mailto:anderolivosg@gmail.com"
            className="text-sm tracking-[0.15em] uppercase bg-foreground text-background px-5 py-2.5 hover:bg-accent hover:text-accent-foreground transition-colors duration-200"
          >
            {t("nav.contact")}
          </a>
        </nav>
        <div className="md:hidden flex items-center gap-4">
          <LanguageSwitcher />
          <button
            onClick={() => setMenuOpen(true)}
            className="text-sm tracking-[0.15em] uppercase hover:text-accent transition-colors duration-200"
            aria-label={t("nav.menu")}
          >
            {t("nav.menu")}
          </button>
        </div>
      </motion.header>

      <MobileMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />

    <section className="min-h-screen px-6 md:px-12 lg:px-24 pt-28 pb-12 flex flex-col">

      {/* Hero Content */}
      <div className="flex-1 grid lg:grid-cols-[1fr_1.1fr] gap-12 lg:gap-20 items-stretch">
        {/* Left — Portrait */}
        <motion.div
          className="order-2 lg:order-1 lg:flex lg:flex-col lg:justify-center lg:h-full"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
        >
          <div className="aspect-[3/4] lg:aspect-auto lg:h-full max-w-sm mx-auto lg:ml-auto lg:mr-0 relative overflow-hidden bg-muted">
            <img
              ref={imgRef}
              src="/me.jpg"
              alt="Anderson Olivos Gamarra"
              className="w-full h-[115%] lg:h-full object-cover object-top will-change-transform"
              style={{ transformOrigin: "top center" }}
            />
            <div className="absolute bottom-0 right-0 w-20 h-20 bg-accent" />
            <div className="absolute bottom-6 left-6">
              <span className="text-[10px] tracking-[0.25em] uppercase text-background/70 bg-foreground/80 px-2 py-1 w-fit backdrop-blur-sm">
                {t("hero.portraitLocation")}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Right — Text */}
        <div className="order-1 lg:order-2 flex flex-col justify-center">
          <motion.div
            className="flex items-center gap-2 mb-8 text-muted-foreground"
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
          >
            <MapPin className="w-3.5 h-3.5" />
            <span className="text-xs tracking-[0.2em] uppercase">{t("hero.location")}</span>
          </motion.div>

          <div className="overflow-hidden mb-2">
            <motion.h1
              className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-normal tracking-[0.04em] leading-[1.0] uppercase"
              custom={1}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
            >
              <span className="block text-accent">ANDERSON</span>
              <span className="block">OLIVOS</span>
              <span className="block">GAMARRA</span>
            </motion.h1>
          </div>

          <motion.div
            className="w-12 h-px bg-accent my-8"
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
          />

          <motion.p
            className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-sm mb-12"
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
          >
            {t("hero.descriptionPre")}{" "}
            <span className="text-foreground font-medium">{t("hero.descriptionHighlight1")}.</span>{" "}
            {t("hero.descriptionMid")}{" "}
            <span className="text-foreground font-medium">{t("hero.descriptionHighlight2")}</span>.
          </motion.p>

          <motion.div
            className="flex items-center gap-8"
            custom={4}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
          >
            <a
              href="#work"
              className="group inline-flex items-center gap-3 text-sm tracking-[0.2em] uppercase font-medium border-b border-foreground pb-0.5 hover:border-accent hover:text-accent transition-colors duration-200"
            >
              {t("hero.cta")}
              <ArrowDownRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1 group-hover:translate-y-1" />
            </a>
            <a
              href="#experience"
              className="text-sm tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground transition-colors duration-200"
            >
              {t("hero.ctaSecondary")}
            </a>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="mt-auto pt-12 flex justify-between items-end"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.0 }}
      >
        <span className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground">
          {t("hero.siteTag")}
        </span>
        <div className="flex flex-col items-center gap-3">
          <span className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
            {t("hero.scroll")}
          </span>
          <div className="w-px h-10 bg-border relative overflow-hidden">
            <motion.div
              className="absolute top-0 left-0 w-full bg-accent"
              style={{ height: "50%" }}
              animate={{ y: ["0%", "200%"] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
            />
          </div>
        </div>
      </motion.div>
    </section>
    </>
  )
}
