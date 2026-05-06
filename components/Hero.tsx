'use client'

import { motion } from 'motion/react'
import { HeroVisual } from './HeroVisual'

const ease = [0.16, 1, 0.3, 1] as const

export function Hero() {
  return (
    <section className="relative w-full overflow-hidden bg-canvas pt-[68px]">
      <SectionPaginator />

      <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-x-6 gap-y-12 px-6 pt-16 pb-28 lg:gap-x-10 lg:px-12 lg:pt-24 lg:pb-36">
        <Eyebrow />

        <div className="col-span-12 order-2 lg:col-span-5 lg:order-1 lg:pt-6">
          <HeroVisual />
        </div>

        <div className="col-span-12 order-1 lg:col-span-7 lg:order-2 lg:pl-8">
          <Headline />
          <SubHeadline />
          <Cta />
          <ProofStrip />
        </div>

        <FootMarker />
      </div>
    </section>
  )
}

function Eyebrow() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease, delay: 0.1 }}
      className="col-span-12 flex flex-wrap items-baseline gap-x-6 gap-y-2"
    >
      <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-clay">
        Manifesto / 01
      </span>
      <span aria-hidden className="hidden h-px flex-1 bg-whisper sm:block" />
      <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-stone">
        Saúde &amp; Estética / Brasil
      </span>
    </motion.div>
  )
}

function Headline() {
  return (
    <motion.h1
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease, delay: 0.25 }}
      className="font-display text-[clamp(2.75rem,6.4vw,5.75rem)] font-medium leading-[1.0] tracking-[-0.018em] text-ink"
      style={{ fontVariationSettings: '"opsz" 144, "SOFT" 100' }}
    >
      <span>Tráfego clínico para </span>
      <em className="not-italic">
        <span className="italic" style={{ fontVariationSettings: '"opsz" 144, "SOFT" 100' }}>
          pele
        </span>
      </em>
      <span>, </span>
      <em className="not-italic">
        <span className="italic" style={{ fontVariationSettings: '"opsz" 144, "SOFT" 100' }}>
          face
        </span>
      </em>
      <span> e </span>
      <em className="not-italic">
        <span className="italic" style={{ fontVariationSettings: '"opsz" 144, "SOFT" 100' }}>
          sorriso
        </span>
      </em>
      <span className="text-clay">.</span>
    </motion.h1>
  )
}

function SubHeadline() {
  return (
    <motion.p
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease, delay: 0.55 }}
      className="mt-9 max-w-[58ch] text-[1.05rem] leading-[1.65] text-ink/75 lg:text-[1.15rem]"
    >
      Especialistas em saúde e estética desde 2018. Mais de 70 clínicas ativas,
      quatro redes nacionais. Pipeline mensurável da impressão de criativo
      à cadeira do consultório, com integração via MCP, Meta Conversion API
      e APIs governamentais brasileiras.
    </motion.p>
  )
}

function Cta() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease, delay: 0.75 }}
      className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4"
    >
      <a
        href="#contato"
        className="group inline-flex items-center gap-3 bg-clay px-7 py-[0.95rem] font-mono text-[12px] font-medium uppercase tracking-[0.18em] text-canvas transition-[filter,transform] duration-200 hover:saturate-[0.94] hover:bg-clay-deep active:translate-y-px"
      >
        Agendar conversa
        <span
          aria-hidden
          className="inline-block transition-transform duration-300 group-hover:translate-x-1"
        >
          {'→'}
        </span>
      </a>

      <a
        href="#catalogo"
        className="group inline-flex items-baseline gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ink/75 transition-colors hover:text-clay"
      >
        Ver catálogo clínico
        <span
          aria-hidden
          className="inline-block transition-transform duration-300 group-hover:translate-x-0.5"
        >
          {'↘'}
        </span>
      </a>
    </motion.div>
  )
}

function ProofStrip() {
  const verticais = [
    'Medicina Estética',
    'Odontologia Estética',
    'Tricologia Avançada',
    'Bem-estar Clínico',
  ]
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, ease, delay: 1 }}
      className="mt-16 border-t border-whisper pt-6"
    >
      <div className="flex items-baseline justify-between gap-4">
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-stone">
          Verticais em operação
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-stone">
          Brasil / 7 estados
        </span>
      </div>
      <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-4">
        {verticais.map((label) => (
          <li
            key={label}
            className="group flex items-baseline gap-2 border-b border-whisper pb-3"
          >
            <span className="h-1 w-1 translate-y-[-2px] rounded-full bg-clay" />
            <span
              className="font-display text-[1.05rem] font-medium text-ink"
              style={{ fontVariationSettings: '"opsz" 144, "SOFT" 100' }}
            >
              {label}
            </span>
          </li>
        ))}
      </ul>
    </motion.div>
  )
}

function FootMarker() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, ease, delay: 1.4 }}
      className="col-span-12 order-3 mt-12 flex items-end justify-between border-t border-whisper pt-6"
    >
      <a
        href="#especialidade"
        className="group flex items-baseline gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-ink/75 transition-colors hover:text-clay"
      >
        <span aria-hidden className="inline-block transition-transform duration-300 group-hover:translate-y-0.5">
          {'↓'}
        </span>
        Continuar / Especialidade
      </a>
      <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-stone">
        01 / 07
      </span>
    </motion.div>
  )
}

const SECTIONS = [
  { id: '#manifesto', n: '01', label: 'Manifesto' },
  { id: '#especialidade', n: '02', label: 'Especialidade' },
  { id: '#catalogo', n: '03', label: 'Catálogo' },
  { id: '#redes', n: '04', label: 'Redes' },
  { id: '#stack', n: '05', label: 'Stack' },
  { id: '#midia', n: '06', label: 'Mídia' },
  { id: '#contato', n: '07', label: 'Contato' },
]

function SectionPaginator() {
  return (
    <motion.aside
      initial={{ opacity: 0, x: 12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, ease, delay: 1 }}
      className="pointer-events-none absolute right-6 top-1/2 z-20 hidden -translate-y-1/2 xl:block"
      aria-label="Índice das seções"
    >
      <ol className="pointer-events-auto flex flex-col gap-3 border-l border-whisper pl-4">
        {SECTIONS.map((s, i) => (
          <li key={s.id}>
            <a
              href={s.id}
              className="group flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-stone transition-colors hover:text-ink"
            >
              <span
                className={
                  'inline-block h-1.5 w-1.5 rounded-full transition-colors ' +
                  (i === 0 ? 'bg-clay' : 'bg-whisper group-hover:bg-clay')
                }
              />
              <span className="w-6">{s.n}</span>
              <span>{s.label}</span>
            </a>
          </li>
        ))}
      </ol>
    </motion.aside>
  )
}
