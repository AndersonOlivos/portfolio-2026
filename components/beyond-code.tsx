"use client"

import { motion } from "framer-motion"
import { useTranslations } from "next-intl"
import Image from "next/image"

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  }),
}

const viewport = { once: true, margin: "-8%" }

// Photos OF Anderson
const personalPhotos = [
  { src: "/beyond/guitarra.jpg", alt: "Playing guitar" },
  { src: "/beyond/yo-foto.JPEG", alt: "Taking photos" },
]

// Photos TAKEN by Anderson (last one is horizontal)
const myPhotos = [
  { src: "/beyond/fotografia-1.jpg", alt: "Photo by Anderson" },
  { src: "/beyond/fotografia-2.JPG", alt: "Photo by Anderson" },
  { src: "/beyond/fotografia-3.JPG", alt: "Photo by Anderson" },
  { src: "/beyond/fotografia-4.JPG", alt: "Photo by Anderson", wide: true },
]

export function BeyondCode() {
  const t = useTranslations("beyondCode")
  const interests = t.raw("interests") as string[]

  const facts = [
    { label: t("readingLabel"),  value: t("readingTitle"),  note: t("readingAuthor") },
    { label: t("padelLabel"),    value: t("padelName"),     note: t("padelNote") },
    { label: t("dishLabel"),     value: t("dishName"),      note: t("dishNote") },
  ]

  return (
    <section id="beyond" className="px-6 md:px-12 lg:px-24 py-24 md:py-32 border-t border-border">
      {/* Header */}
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
      </motion.div>

      {/* Interest tags + spirit text */}
      <motion.div
        className="mb-16 grid md:grid-cols-2 gap-10 md:gap-16 items-start"
        variants={fadeUp}
        custom={1}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
      >
        <div>
          <span className="text-[10px] tracking-[0.35em] uppercase text-muted-foreground block mb-6">
            {t("interestsLabel")}
          </span>
          <div className="flex flex-wrap gap-2">
            {interests.map((tag) => (
              <span
                key={tag}
                className="text-[10px] tracking-[0.12em] uppercase border border-border px-3 py-1.5 text-muted-foreground hover:border-accent hover:text-accent transition-colors duration-200"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <p className="text-sm text-muted-foreground leading-relaxed border-l-2 border-accent pl-5 italic">
          {t("spiritText")}
        </p>
      </motion.div>

      {/* Fact rows */}
      <div className="space-y-0 mb-20">
        {facts.map((fact, i) => (
          <motion.div
            key={fact.label}
            className="grid sm:grid-cols-[180px_1fr] gap-4 sm:gap-8 py-7 border-b border-border items-start"
            variants={fadeUp}
            custom={i + 2}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
          >
            <span className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground pt-1">
              {fact.label}
            </span>
            <div>
              <p className="text-base tracking-[0.02em] font-normal">{fact.value}</p>
              <p className="text-sm text-muted-foreground mt-1">{fact.note}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Photos — two clearly labelled groups */}
      <motion.div
        className="space-y-12"
        variants={fadeUp}
        custom={5}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
      >
        {/* Group 1: Photos OF Anderson */}
        <div>
          <span className="text-[10px] tracking-[0.35em] uppercase text-muted-foreground block mb-4">
            Anderson
          </span>
          <div className="grid grid-cols-2 md:max-w-lg gap-3">
            {personalPhotos.map((photo) => (
              <div key={photo.src}>
                <div className="relative aspect-[3/4] bg-muted overflow-hidden group mb-2">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    className="object-cover object-center grayscale group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
                <span className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
                  {photo.alt}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Group 2: Photos TAKEN by Anderson */}
        <div>
          <span className="text-[10px] tracking-[0.35em] uppercase text-muted-foreground block mb-4">
            {t("photosLabel")}
          </span>
          {/*
            Layout: 3 squares in a row, then the horizontal photo full-width below.
            On mobile the squares are still 3-col (small but clear), wide spans full width.
          */}
          <div className="space-y-3">
            <div className="grid grid-cols-3 gap-3">
              {myPhotos.filter((p) => !p.wide).map((photo) => (
                <div key={photo.src} className="relative aspect-[3/4] bg-muted overflow-hidden group">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    className="object-cover grayscale group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
              ))}
            </div>
            {myPhotos.filter((p) => p.wide).map((photo) => (
              <div key={photo.src} className="relative aspect-[16/9] bg-muted overflow-hidden group">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  className="object-cover grayscale group-hover:scale-[1.03] transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  )
}
