'use client'

import { motion } from 'motion/react'

const LINKS = [
  { href: '#especialidade', label: 'Especialidade' },
  { href: '#catalogo', label: 'Catálogo' },
  { href: '#redes', label: 'Redes' },
  { href: '#stack', label: 'Stack' },
  { href: '#midia', label: 'Mídia' },
]

const ease = [0.16, 1, 0.3, 1] as const

export function Nav() {
  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease }}
      className="nav-blur fixed inset-x-0 top-0 z-50 border-b border-whisper"
    >
      <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between gap-8 px-6 lg:px-12">
        <a href="#" className="group flex items-baseline gap-3">
          <span
            className="font-display text-[1.6rem] font-medium leading-none text-ink"
            style={{ fontVariationSettings: '"opsz" 144, "SOFT" 100' }}
          >
            <span className="italic">Vero</span>
            <span>midia</span>
          </span>
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.22em] text-stone sm:inline">
            Saúde &amp; Estética / Est. 2018
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Navegação principal">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative font-sans text-[14px] text-ink/85 transition-colors hover:text-ink"
            >
              {link.label}
              <span
                aria-hidden
                className="absolute inset-x-0 -bottom-1.5 block h-px origin-left scale-x-0 bg-clay transition-transform duration-300 group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        <a
          href="#contato"
          className="group inline-flex items-center gap-2 border border-ink/85 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ink transition-colors hover:bg-ink hover:text-canvas"
        >
          Falar conosco
          <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5">
            {'→'}
          </span>
        </a>
      </div>
    </motion.header>
  )
}
