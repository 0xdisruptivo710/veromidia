'use client'

import { motion } from 'motion/react'

type Frame = {
  id: string
  rotate: number
  ty: string
  gradient: string
  imageUrl: string
  alt: string
  protocolo: string
  caption: string
  duracao: string
}

const FRAMES: Frame[] = [
  {
    id: 'f1',
    rotate: -2,
    ty: '0%',
    gradient:
      'radial-gradient(125% 110% at 35% 20%, #F2C9A6 0%, #C77F58 45%, #6B2E1B 100%)',
    imageUrl:
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&q=80&auto=format&fit=crop',
    alt: 'Procedimento estético facial em close',
    protocolo: 'Bioestimulador',
    caption: 'Captação clínica de procedimento facial',
    duracao: '0:42',
  },
  {
    id: 'f2',
    rotate: 1.4,
    ty: '8%',
    gradient:
      'radial-gradient(130% 115% at 30% 22%, #E5C7B5 0%, #A88164 50%, #3F2A1F 100%)',
    imageUrl:
      'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=600&q=80&auto=format&fit=crop',
    alt: 'Material clínico de aplicação',
    protocolo: 'Toxina + Skinbooster',
    caption: 'Resultado clínico em paciente real, autorizado LGPD',
    duracao: '0:58',
  },
  {
    id: 'f3',
    rotate: -1.8,
    ty: '4%',
    gradient:
      'radial-gradient(125% 115% at 28% 25%, #DCC09A 0%, #B89568 40%, #5C4327 80%, #2A1F18 100%)',
    imageUrl:
      'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=600&q=80&auto=format&fit=crop',
    alt: 'Recepção e ambiente de clínica estética',
    protocolo: 'Diagnóstico',
    caption: 'Recepção e protocolo de avaliação inicial',
    duracao: '1:12',
  },
  {
    id: 'f4',
    rotate: 2.2,
    ty: '12%',
    gradient:
      'radial-gradient(130% 110% at 35% 22%, #ECCFB0 0%, #C19075 45%, #4A2917 100%)',
    imageUrl:
      'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=600&q=80&auto=format&fit=crop',
    alt: 'Procedimento odontológico estético',
    protocolo: 'Bioestética Dental',
    caption: 'Antes e depois de protocolo dental estético',
    duracao: '0:36',
  },
]

const ease = [0.16, 1, 0.3, 1] as const

export function Midia() {
  return (
    <section id="midia" className="relative w-full overflow-hidden bg-surface py-24 lg:py-36">
      <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-x-6 gap-y-12 px-6 lg:gap-x-10 lg:px-12">
        <div className="col-span-12 flex items-baseline gap-6">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-clay">
            Mídia &amp; Conteúdo / 06
          </span>
          <span aria-hidden className="h-px flex-1 bg-whisper" />
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-stone">
            Equipe própria / São Paulo
          </span>
        </div>

        <div className="col-span-12 lg:col-span-5 lg:pt-2">
          <h2
            className="font-display text-[clamp(2.25rem,5vw,4.25rem)] font-medium leading-[1.04] tracking-[-0.018em] text-ink"
            style={{ fontVariationSettings: '"opsz" 144, "SOFT" 100' }}
          >
            Captamos e <span className="italic">editamos</span>. Não terceirizamos.
          </h2>
          <p className="mt-7 text-[1.05rem] leading-[1.7] text-ink/75">
            Equipe interna de social media, captação presencial nas clínicas,
            roteirização baseada em dados de campanha, edição em ritmo semanal.
          </p>
          <p className="mt-5 text-[1.05rem] leading-[1.7] text-ink/75">
            O criativo do anúncio é o mesmo time que entende o protocolo
            clínico, a paciente avatar e o resultado real do procedimento.
            Conteúdo de cliente não vira commodity terceirizada.
          </p>
        </div>

        <div className="col-span-12 lg:col-span-7">
          <div className="grid grid-cols-2 gap-x-5 gap-y-6 lg:gap-x-7">
            {FRAMES.map((frame, i) => (
              <motion.figure
                key={frame.id}
                initial={{ opacity: 0, y: 30, rotate: frame.rotate * 0.3 }}
                whileInView={{ opacity: 1, y: 0, rotate: frame.rotate }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.9, ease, delay: 0.15 + i * 0.12 }}
                style={{ transform: `translateY(${frame.ty}) rotate(${frame.rotate}deg)` }}
                className="group relative aspect-[9/14] w-full overflow-hidden border border-ink/10 shadow-[0_4px_12px_rgba(42,31,24,0.08),0_24px_40px_-16px_rgba(42,31,24,0.18)]"
              >
                <div
                  aria-hidden
                  className="absolute inset-0"
                  style={{ background: frame.gradient }}
                />
                <img
                  src={frame.imageUrl}
                  alt={frame.alt}
                  loading="lazy"
                  decoding="async"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none'
                  }}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/10 via-ink/15 to-ink/65"
                />

                <div className="absolute left-3 top-3 flex items-center gap-1.5">
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-canvas" />
                  <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-canvas">
                    {frame.protocolo}
                  </span>
                </div>

                <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-3">
                  <span className="max-w-[68%] font-mono text-[9px] uppercase leading-[1.5] tracking-[0.16em] text-canvas/85">
                    {frame.caption}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-canvas">
                    {frame.duracao}
                  </span>
                </div>
              </motion.figure>
            ))}
          </div>
        </div>

        <div className="col-span-12 mt-6 flex flex-wrap items-baseline justify-between gap-4 border-t border-whisper pt-6">
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-stone">
            Editorial / Performance / Reels
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-stone">
            Captação semanal contínua
          </span>
        </div>
      </div>
    </section>
  )
}
