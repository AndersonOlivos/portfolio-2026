"use client"

import { useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useTranslations } from "next-intl"
import { LanguageSwitcher } from "@/components/language-switcher"
import { Github, Linkedin, Mail, Download } from "lucide-react"

const EASE = [0.76, 0, 0.24, 1] as [number, number, number, number]

interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const t = useTranslations()

  // Lock body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => { document.body.style.overflow = "" }
  }, [isOpen])

  const navItems = [
    { key: "work", href: "#work", label: t("nav.work") },
    { key: "experience", href: "#experience", label: t("nav.experience") },
    { key: "about", href: "#about", label: t("nav.about") },
    { key: "beyond", href: "#beyond", label: t("nav.beyond") },
    { key: "contact", href: "#contact", label: t("nav.contact") },
  ]

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 bg-foreground flex flex-col px-6 py-12"
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          {/* Top bar */}
          <div className="flex items-center justify-between mb-16">
            <span className="text-sm tracking-[0.2em] uppercase font-medium text-background">
              Anderson Olivos
            </span>
            <div className="flex items-center gap-6">
              <div className="[&_button]:text-background/50 [&_button]:hover:text-accent">
                <LanguageSwitcher />
              </div>
              <button
                onClick={onClose}
                className="text-sm tracking-[0.2em] uppercase text-background/60 hover:text-accent transition-colors duration-200"
                aria-label="Close menu"
              >
                ✕ Close
              </button>
            </div>
          </div>

          {/* Nav links */}
          <nav className="flex-1 flex flex-col justify-center gap-2">
            {navItems.map((item, i) => (
              <motion.div
                key={item.key}
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5, delay: 0.15 + i * 0.08, ease: EASE }}
              >
                <a
                  href={item.href}
                  onClick={onClose}
                  className="group flex items-baseline gap-4 py-3 border-b border-background/10 hover:border-accent/40 transition-colors duration-300"
                >
                  <span className="text-[10px] tracking-[0.3em] uppercase text-background/30 w-6">
                    0{i + 1}
                  </span>
                  <span className="text-5xl sm:text-6xl font-normal tracking-[0.03em] uppercase text-background group-hover:text-accent transition-colors duration-300">
                    {item.label}
                  </span>
                </a>
              </motion.div>
            ))}
          </nav>

          {/* Bottom bar */}
          <motion.div
            className="flex items-center justify-between pt-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, delay: 0.55 }}
          >
            <div className="flex items-center gap-6">
              <a
                href="https://github.com/AndersonOlivos"
                target="_blank"
                rel="noopener noreferrer"
                className="text-background/40 hover:text-accent transition-colors duration-200"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com/in/andersonolivos"
                target="_blank"
                rel="noopener noreferrer"
                className="text-background/40 hover:text-accent transition-colors duration-200"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="mailto:anderolivosg@gmail.com"
                className="text-background/40 hover:text-accent transition-colors duration-200"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>

            <a
              href="/cv/OlivosGamarraAnderson_en.pdf"
              download
              onClick={onClose}
              className="inline-flex items-center gap-2 text-[10px] tracking-[0.25em] uppercase text-background/40 hover:text-accent transition-colors duration-200"
            >
              <Download className="w-3.5 h-3.5" />
              CV
            </a>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
