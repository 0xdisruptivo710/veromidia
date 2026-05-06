'use client'

import { motion } from 'motion/react'

const ease = [0.16, 1, 0.3, 1] as const

type Card = {
  id: string
  rotate: number
  translateX: string
  translateY: string
  z: number
  gradient: string
  imageUrl: string
  alt: string
  label: string
  index: string
  caption: string
}

const CARDS: Card[] = [
  {
    id: 'espaco',
    rotate: -3.2,
    translateX: '6%',
    translateY: '10%',
    z: 1,
    gradient:
      'radial-gradient(120% 110% at 80% 20%, #C9A883 0%, #9B7B3F 35%, #5C4327 70%, #2A1F18 100%)',
    imageUrl:
      'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=900&q=80&auto=format&fit=crop',
    alt: 'Recepção e ambientação de clínica estética',
    label: 'Espaço / Clínica',
    index: '03',
    caption: 'Recepção e ambientação para captação',
  },
  {
    id: 'protocolo',
    rotate: 2.4,
    translateX: '-3%',
    translateY: '5%',
    z: 2,
    gradient:
      'radial-gradient(130% 120% at 30% 25%, #E2A584 0%, #C56A47 38%, #A0432F 65%, #5E2316 100%)',
    imageUrl:
      'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=900&q=80&auto=format&fit=crop',
    alt: 'Material clínico e produto estético',
    label: 'Protocolo / Material',
    index: '02',
    caption: 'Material clínico e procedimento',
  },
  {
    id: 'pele',
    rotate: -1.2,
    translateX: '0%',
    translateY: '0%',
    z: 3,
    gradient:
      'radial-gradient(135% 130% at 35% 28%, #F6E2CD 0%, #EBC1A7 35%, #C68F73 65%, #6E3D27 100%)',
    imageUrl:
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=900&q=80&auto=format&fit=crop',
    alt: 'Detalhe macro de tratamento estético facial',
    label: 'Pele / Detalhe',
    index: '01',
    caption: 'Captação macro de procedimento',
  },
]

export function HeroVisual() {
  return (
    <div
      className="relative mx-auto aspect-[4/5] w-full max-w-[440px]"
      aria-label="Moodboard visual da Veromidia"
    >
      {CARDS.map((card, i) => (
        <motion.figure
          key={card.id}
          initial={{ opacity: 0, y: 32, rotate: card.rotate * 0.4 }}
          animate={{ opacity: 1, y: 0, rotate: card.rotate }}
          transition={{ duration: 1.1, ease, delay: 0.4 + i * 0.18 }}
          style={{
            zIndex: card.z,
            transform: `translate(${card.translateX}, ${card.translateY}) rotate(${card.rotate}deg)`,
          }}
          className="absolute inset-0 origin-bottom-left"
        >
          <div
            className="relative h-full w-full overflow-hidden border border-ink/10 shadow-[0_2px_8px_rgba(42,31,24,0.06),0_18px_44px_-12px_rgba(42,31,24,0.18)]"
            style={{ background: card.gradient }}
          >
            <img
              src={card.imageUrl}
              alt={card.alt}
              loading="eager"
              decoding="async"
              onError={(e) => {
                e.currentTarget.style.display = 'none'
              }}
              className="absolute inset-0 h-full w-full object-cover"
            />

            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/5 via-ink/10 to-ink/65"
            />

            <div className="absolute left-5 top-5 flex items-center gap-2">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-canvas" />
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-canvas">
                {card.label}
              </span>
            </div>

            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
              <span className="max-w-[60%] font-mono text-[10px] uppercase leading-[1.4] tracking-[0.16em] text-canvas/85">
                {card.caption}
              </span>
              <span
                className="font-display text-[2.5rem] font-medium leading-none text-canvas"
                style={{ fontVariationSettings: '"opsz" 144, "SOFT" 100' }}
              >
                {card.index}
              </span>
            </div>
          </div>
        </motion.figure>
      ))}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.4, ease }}
        className="absolute -bottom-10 left-0 right-0 flex items-center justify-between border-t border-whisper pt-3"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-stone">
          Moodboard / Captação clínica
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-stone">
          Equipe própria
        </span>
      </motion.div>
    </div>
  )
}
