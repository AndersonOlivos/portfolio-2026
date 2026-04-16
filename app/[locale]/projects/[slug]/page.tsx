import { getTranslations, setRequestLocale } from "next-intl/server"
import { Link } from "@/i18n/navigation"
import { ArrowUpRight, ArrowLeft, ArrowRight, ArrowDown, Github } from "lucide-react"
import { notFound } from "next/navigation"
import Image from "next/image"
import type { Metadata } from "next"
import { Reveal, PageReveal } from "@/components/motion/reveal"

const SLUGS = ["runffee", "padelrank", "buinsoft"] as const
type Slug = (typeof SLUGS)[number]

export function generateStaticParams() {
  const locales = ["en", "es"]
  return locales.flatMap((locale) =>
    SLUGS.map((slug) => ({ locale, slug }))
  )
}

// ─── Static data per project (non-translatable) ──────────────────────────────

const stacks: Record<Slug, { category: string; items: string[] }[]> = {
  runffee: [
    { category: "Frontend",     items: ["Angular 17", "TypeScript", "Hostinger (deploy)"] },
    { category: "Backend",      items: ["Spring Boot", "Java 21", "Spring Security + JWT", "JPA / Hibernate", "WebSockets"] },
    { category: "Database",     items: ["PostgreSQL", "Render (cloud)"] },
    { category: "Integrations", items: ["Strava API"] },
  ],
  padelrank: [
    { category: "Framework",  items: ["Symfony 8", "PHP 8.2+"] },
    { category: "Frontend",   items: ["Twig", "Tailwind CSS"] },
    { category: "Database",   items: ["MySQL", "Doctrine ORM"] },
    { category: "Security",   items: ["Symfony Security", "ROLE_USER", "ROLE_ADMIN"] },
  ],
  buinsoft: [
    { category: "AI Layer",    items: ["Claude API", "AI Agents", "LLM Orchestration"] },
    { category: "Automation",  items: ["Process Automation", "Workflow tools", "No-code integrations"] },
    { category: "Web",         items: ["Next.js / React", "TypeScript", "Tailwind CSS"] },
    { category: "Data",        items: ["PostgreSQL", "REST APIs", "Database design"] },
  ],
}

const meta: Record<Slug, { year: string; role: string; github: string | null }> = {
  runffee:   { year: "2025", role: "Team Lead",            github: "https://github.com/EquipoRunffee/Runffee" },
  padelrank: { year: "2024", role: "Solo Developer",       github: "https://github.com/AndersonOlivos/padelrank" },
  buinsoft:  { year: "2026", role: "Developer · Erasmus+", github: null },
}

const nav: Record<Slug, { prev: Slug | null; next: Slug | null }> = {
  runffee:   { prev: null,        next: "padelrank" },
  padelrank: { prev: "runffee",   next: "buinsoft"  },
  buinsoft:  { prev: "padelrank", next: null         },
}

const heroImages: Record<Slug, { src: string; alt: string }> = {
  runffee:   { src: "/runffee/encabezado-runffee.jpg",     alt: "Runffee app screenshot" },
  padelrank: { src: "/padelrank/encabezado-padelrank.png", alt: "PadelRank app screenshot" },
  buinsoft:  { src: "/buinsoft/encabezado-buinsoft.png",   alt: "Buinsoft workspace" },
}

// Screenshots shown after the Overview section
const earlyGalleries: Record<Slug, { src: string; alt: string }[]> = {
  runffee: [
    { src: "/runffee/runffee-iphone-1.png", alt: "Runffee screen 1" },
    { src: "/runffee/runffee-iphone-2.png", alt: "Runffee screen 2" },
  ],
  padelrank: [
    { src: "/padelrank/padelrank-tablet-vertical-2.png", alt: "PadelRank dashboard" },
    { src: "/padelrank/padelrank-tablet-horizontal-1.png", alt: "PadelRank rankings" },
  ],
  buinsoft: [],
}

// Screenshots shown after the Features section
const lateGalleries: Record<Slug, { src: string; alt: string }[]> = {
  runffee: [
    { src: "/runffee/runffee-iphone-3.png", alt: "Runffee screen 3" },
    { src: "/runffee/runffee-iphone-4.png", alt: "Runffee screen 4" },
  ],
  padelrank: [
    { src: "/padelrank/padelrank-tablet-horizontal-2.png", alt: "PadelRank mobile view" },
  ],
  buinsoft: [],
}

// Optional demo video per project
const projectVideo: Partial<Record<Slug, string>> = {
  padelrank: "/padelrank/padelrank-video-horizontal.gif",
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; locale: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const titles: Record<string, string> = {
    runffee:   "Runffee — Anderson Olivos",
    padelrank: "PadelRank — Anderson Olivos",
    buinsoft:  "Buinsoft — Anderson Olivos",
  }
  return { title: titles[slug] ?? "Project — Anderson Olivos" }
}

// ─── Page ────────────────────────────────────────────────────────────────────

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string; locale: string }>
}) {
  const { slug, locale } = await params

  setRequestLocale(locale)

  if (!SLUGS.includes(slug as Slug)) notFound()
  const s = slug as Slug

  const tProject = await getTranslations(`pages.${s}`)
  const tCommon  = await getTranslations("pages.common")
  const tNav     = await getTranslations("nav")

  const features    = tProject.raw("features") as { title: string; description: string }[]
  const stack       = stacks[s]
  const info        = meta[s]
  const links       = nav[s]
  const hero        = heroImages[s]
  const earlyGallery = earlyGalleries[s]
  const lateGallery  = lateGalleries[s]
  const video        = projectVideo[s]

  // ── helpers ──
  const SectionGrid = ({ label, children }: { label: string; children: React.ReactNode }) => (
    <section className="px-6 md:px-12 lg:px-24 py-16 md:py-24 border-b border-border">
      <div className="grid lg:grid-cols-[1fr_2fr] gap-12 lg:gap-24">
        <Reveal>
          <span className="text-[10px] tracking-[0.35em] uppercase text-muted-foreground">{label}</span>
        </Reveal>
        <Reveal delay={0.12}>
          <div>{children}</div>
        </Reveal>
      </div>
    </section>
  )

  // Floating device strip — white-bg images "float" on the page bg via drop-shadow
  const DeviceStrip = ({ images, wide = false }: { images: { src: string; alt: string }[]; wide?: boolean }) => (
    <div className="px-6 md:px-12 lg:px-24 py-14 border-b border-border">
      {images.length === 1 ? (
        <Reveal className="max-w-xl mx-auto">
          <Image
            src={images[0].src}
            alt={images[0].alt}
            width={800}
            height={1000}
            className="w-full h-auto drop-shadow-[0_12px_40px_rgba(0,0,0,0.13)]"
          />
        </Reveal>
      ) : (
        <div className={`grid gap-10 md:gap-12 grid-cols-1 ${wide ? "sm:grid-cols-2" : "md:grid-cols-2"}`}>
          {images.map((img, i) => (
            <Reveal key={img.src} delay={i * 0.1}>
              <Image
                src={img.src}
                alt={img.alt}
                width={800}
                height={600}
                className="w-full h-auto drop-shadow-[0_12px_40px_rgba(0,0,0,0.13)]"
              />
            </Reveal>
          ))}
        </div>
      )}
    </div>
  )

  return (
    <PageReveal>
      <main className="min-h-screen bg-background text-foreground">
        {/* Nav */}
        <nav className="px-6 md:px-12 lg:px-24 py-8 flex items-center justify-between border-b border-border">
          <Link href="/" className="inline-flex items-center gap-2 text-sm tracking-[0.15em] uppercase hover:text-accent transition-colors duration-200">
            <ArrowLeft className="w-4 h-4" />
            {tNav("back")}
          </Link>
          <span className="text-sm tracking-[0.2em] uppercase font-medium">Anderson Olivos</span>
        </nav>

        {/* Hero — full-bleed image with dark overlay and text on top */}
        <section className={`relative overflow-hidden border-b border-border flex flex-col justify-end ${s === "buinsoft" ? "min-h-[360px] md:min-h-[460px] bg-black" : "min-h-[550px] md:min-h-[75vh]"}`}>
          {/* Background image */}
          {s === "buinsoft" ? (
            // Buinsoft: logo centered, max-width to avoid pixelation, inverted on black bg
            <div className="absolute inset-0 flex items-center justify-center p-10 md:p-16" style={{ paddingBottom: "120px" }}>
              <Image
                src={hero.src}
                alt={hero.alt}
                width={800}
                height={400}
                className="w-full max-w-lg h-auto object-contain"
                style={{ filter: "grayscale(1) invert(1)" }}
                priority
              />
            </div>
          ) : (
            <Image src={hero.src} alt={hero.alt} fill className="object-cover grayscale" priority />
          )}

          {/* Gradient overlay: transparent top → dark bottom */}
          <div className={`absolute inset-0 bg-gradient-to-t ${s === "buinsoft" ? "from-black/98 via-black/30 to-transparent" : "from-black/92 via-black/60 to-black/30"}`} />

          {/* Text content — sits above the overlay */}
          <div className="relative px-6 md:px-12 lg:px-24 pb-16 md:pb-24 pt-32">
            <Reveal immediate>
              <div className="flex flex-wrap items-center gap-4 mb-8">
                <span className="text-[10px] tracking-[0.35em] uppercase text-white/55">{info.year}</span>
                <div className="h-px w-12 bg-white/25" />
                <span className="text-[10px] tracking-[0.25em] uppercase bg-accent text-accent-foreground px-3 py-1">
                  {info.role}
                </span>
                <span className="text-[10px] tracking-[0.2em] uppercase text-white/55 border border-white/25 px-3 py-1">
                  {tProject("badge1")}
                </span>
              </div>
            </Reveal>

            <Reveal immediate delay={0.1}>
              <h1 className="text-5xl md:text-7xl lg:text-8xl tracking-[0.02em] uppercase leading-[1.0] mb-8 text-white">
                {s === "padelrank" ? "PadelRank" : s.charAt(0).toUpperCase() + s.slice(1)}
              </h1>
            </Reveal>

            <Reveal immediate delay={0.2}>
              {s === "runffee" ? (
                <p className="text-lg md:text-xl text-white/65 leading-relaxed max-w-2xl mb-10">
                  {tProject("tagline")}{" "}
                  <span className="text-white/90 italic">{tProject("taglineAccent")}</span>
                  {tProject("taglineEnd")}
                </p>
              ) : (
                <p className="text-lg md:text-xl text-white/65 leading-relaxed max-w-2xl mb-10">
                  {tProject("tagline")}
                </p>
              )}
            </Reveal>

            <Reveal immediate delay={0.3}>
              <div className="flex flex-wrap gap-4">
                {info.github && (
                  <a
                    href={info.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-3 border border-white/35 text-white px-6 py-3 text-sm tracking-[0.15em] uppercase hover:border-accent hover:text-accent transition-colors duration-200"
                  >
                    <Github className="w-4 h-4" />
                    {tProject("githubBtn")}
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                )}
              </div>
            </Reveal>
          </div>
        </section>

        {/* Confidential banner — buinsoft only */}
        {s === "buinsoft" && (
          <Reveal>
            <section className="px-6 md:px-12 lg:px-24 py-10 bg-accent/10 border-b border-border">
              <p className="text-sm text-muted-foreground leading-relaxed max-w-3xl">
                <span className="text-foreground font-medium">{tProject("confidentialLabel")}</span>{" "}
                {tProject("confidentialNote")}
              </p>
            </section>
          </Reveal>
        )}

        {/* Overview */}
        <SectionGrid label={tProject("overviewLabel")}>
          <div className="space-y-6 text-muted-foreground leading-relaxed">
            <p>{tProject("overview1")}</p>
            <p>{tProject("overview2")}</p>
            <p>{tProject("overview3")}</p>
          </div>
        </SectionGrid>

        {/* Early device strip — after overview */}
        {earlyGallery.length > 0 && <DeviceStrip images={earlyGallery} wide={s === "padelrank"} />}

        {/* Before / After — buinsoft only */}
        {s === "buinsoft" && (
          <Reveal>
            <section className="px-6 md:px-12 lg:px-24 py-16 border-b border-border">
              <span className="text-[10px] tracking-[0.35em] uppercase text-muted-foreground block mb-10">
                Before · After
              </span>

              {/* Grid: [old] [arrow] [new] on desktop, stacked on mobile */}
              <div className="grid md:grid-cols-[1fr_56px_1fr] gap-6 items-center">
                {/* Old — WordPress */}
                <div className="flex flex-col gap-4">
                  <span className="text-[10px] tracking-[0.25em] uppercase text-muted-foreground">
                    Before — WordPress
                  </span>
                  <div className="relative">
                    <Image
                      src="/buinsoft/buinsoft-old-laptop.png"
                      alt="Buinsoft old website (WordPress)"
                      width={900}
                      height={600}
                      className="w-full h-auto opacity-60 grayscale drop-shadow-[0_8px_28px_rgba(0,0,0,0.10)]"
                    />
                    <div className="absolute inset-0 bg-background/10" />
                  </div>
                </div>

                {/* Arrow indicator */}
                <div className="flex items-center justify-center">
                  {/* Mobile: down arrow between stacked images */}
                  <div className="md:hidden flex flex-col items-center gap-2 py-1">
                    <div className="w-px h-6 bg-border" />
                    <ArrowDown className="w-5 h-5 text-accent" />
                    <div className="w-px h-6 bg-border" />
                  </div>
                  {/* Desktop: right arrow */}
                  <div className="hidden md:flex flex-col items-center gap-2">
                    <div className="h-px w-6 bg-border" />
                    <ArrowRight className="w-5 h-5 text-accent" />
                    <div className="h-px w-6 bg-border" />
                  </div>
                </div>

                {/* New — My build */}
                <div className="flex flex-col gap-4">
                  <span className="text-[10px] tracking-[0.25em] uppercase text-accent">
                    After — My Build
                  </span>
                  <Image
                    src="/buinsoft/buinsoft-new-laptop.png"
                    alt="Buinsoft new website"
                    width={900}
                    height={600}
                    className="w-full h-auto drop-shadow-[0_16px_48px_rgba(0,0,0,0.18)]"
                  />
                </div>
              </div>
            </section>
          </Reveal>
        )}

        {/* Stack / Tooling */}
        <SectionGrid label={tProject(s === "buinsoft" ? "toolingLabel" : "stackLabel")}>
          <div className="grid sm:grid-cols-2 gap-8">
            {stack.map((layer, i) => (
              <Reveal key={layer.category} delay={i * 0.08}>
                <div>
                  <h3 className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground mb-4 pb-2 border-b border-border">
                    {layer.category}
                  </h3>
                  <ul className="space-y-2">
                    {layer.items.map((item) => (
                      <li key={item} className="text-sm flex items-center gap-2">
                        <span className="text-accent text-xs">—</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </SectionGrid>

        {/* Demo GIF — padelrank only, after stack */}
        {video && (
          <Reveal>
            <section className="px-6 md:px-12 lg:px-24 py-16 border-b border-border flex justify-center">
              <Image
                src={video}
                alt="PadelRank interactive demo"
                width={1200}
                height={750}
                unoptimized
                className="w-full max-w-3xl rounded-2xl drop-shadow-[0_20px_60px_rgba(0,0,0,0.15)]"
              />
            </section>
          </Reveal>
        )}

        {/* Visual showcase — buinsoft mobile + dark mode, after stack */}
        {s === "buinsoft" && (
          <section className="px-6 md:px-12 lg:px-24 py-16 border-b border-border">
            <span className="text-[10px] tracking-[0.35em] uppercase text-muted-foreground block mb-10">
              Visual
            </span>
            <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-start">
              <Reveal>
                <div className="flex flex-col gap-4">
                  <span className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground">Mobile</span>
                  <Image
                    src="/buinsoft/buinsoft-mobile-1.png"
                    alt="Buinsoft mobile view"
                    width={600}
                    height={900}
                    className="w-full h-auto drop-shadow-[0_12px_40px_rgba(0,0,0,0.13)]"
                  />
                </div>
              </Reveal>
              <Reveal delay={0.12}>
                <div className="flex flex-col gap-4 md:pt-12">
                  <span className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground">Dark Mode</span>
                  <Image
                    src="/buinsoft/buinsoft-new-laptop-2.png"
                    alt="Buinsoft new website dark mode"
                    width={900}
                    height={600}
                    className="w-full h-auto drop-shadow-[0_12px_40px_rgba(0,0,0,0.18)]"
                  />
                </div>
              </Reveal>
            </div>
          </section>
        )}

        {/* Key Features */}
        <SectionGrid label={tProject("featuresLabel")}>
          <div className="grid sm:grid-cols-2 gap-8">
            {features.map((h, i) => (
              <Reveal key={h.title} delay={i * 0.1}>
                <div className="group border border-border p-6 hover:border-accent transition-colors duration-300 h-full">
                  <span className="text-[10px] tracking-[0.25em] uppercase text-muted-foreground block mb-3">
                    0{i + 1}
                  </span>
                  <h3 className="text-sm font-medium tracking-[0.05em] uppercase mb-3 group-hover:text-accent transition-colors duration-200">
                    {h.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{h.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </SectionGrid>

        {/* Late device strip — after features */}
        {lateGallery.length > 0 && <DeviceStrip images={lateGallery} wide={s === "padelrank"} />}

        {/* Learned / AI reflection */}
        {s === "buinsoft" ? (
          <>
            <SectionGrid label={tProject("aiLabel")}>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>{tProject("ai1")}</p>
                <p>{tProject("ai2")}</p>
                <p>{tProject("ai3")}</p>
              </div>
            </SectionGrid>
            <SectionGrid label={tProject("ctaTitle")}>
              <div>
                <p className="text-muted-foreground leading-relaxed mb-8">{tProject("ctaText")}</p>
                <a
                  href="mailto:anderolivosg@gmail.com"
                  className="group inline-flex items-center gap-3 bg-foreground text-background px-6 py-3 text-sm tracking-[0.15em] uppercase hover:bg-accent hover:text-accent-foreground transition-colors duration-200"
                >
                  {tProject("ctaBtn")}
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </SectionGrid>
          </>
        ) : (
          <SectionGrid label={tProject("learnedLabel")}>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>{tProject("learned1")}</p>
              <p>{tProject("learned2")}</p>
              {s === "runffee" && <p>{tProject("learned3")}</p>}
            </div>
          </SectionGrid>
        )}

        {/* Footer nav */}
        <Reveal>
          <section className="px-6 md:px-12 lg:px-24 py-12">
            <div className="flex items-center justify-between">
              {links.prev ? (
                <Link
                  href={`/projects/${links.prev}`}
                  className="inline-flex items-center gap-2 text-sm tracking-[0.15em] uppercase hover:text-accent transition-colors duration-200"
                >
                  <ArrowLeft className="w-4 h-4" />
                  {tProject("navPrev")}
                </Link>
              ) : (
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 text-sm tracking-[0.15em] uppercase hover:text-accent transition-colors duration-200"
                >
                  <ArrowLeft className="w-4 h-4" />
                  {tCommon("allProjects")}
                </Link>
              )}

              {links.next ? (
                <Link
                  href={`/projects/${links.next}`}
                  className="group inline-flex items-center gap-2 text-sm tracking-[0.15em] uppercase hover:text-accent transition-colors duration-200"
                >
                  {tProject("navNext")}
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              ) : (
                <Link
                  href="/"
                  className="group inline-flex items-center gap-2 text-sm tracking-[0.15em] uppercase hover:text-accent transition-colors duration-200"
                >
                  {tProject("navHome")}
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              )}
            </div>
          </section>
        </Reveal>
      </main>
    </PageReveal>
  )
}
