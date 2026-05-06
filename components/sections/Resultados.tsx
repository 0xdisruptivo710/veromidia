'use client'

import { motion } from 'motion/react'

const MARQUEE_TOP = [
  'Harmonização Facial',
  'Bioestimulador de Colágeno',
  'Toxina Botulínica',
  'Preenchimento Labial',
  'Fios de Sustentação',
  'Skinbooster',
  'Microagulhamento',
  'Peeling de Diamante',
  'Laser CO2 Fracionado',
  'Lifting Sem Corte',
  'Rinomodelação',
  'Bichectomia',
]

const MARQUEE_BOTTOM = [
  'Lipo HD',
  'Criolipólise',
  'Radiofrequência Microagulhada',
  'Implante Capilar FUE',
  'Tricologia',
  'Facetas em Cerâmica',
  'Lente de Contato Dental',
  'Clareamento a Laser',
  'Implante Dentário',
  'Reabilitação Oral',
  'Hollywood Smile',
  'Ortodontia Lingual',
]

type Item = {
  index: string
  nome: string
  categoria: string
  pov: string
}

type Coluna = {
  titulo: string
  vertical: string
  itens: Item[]
}

const COLUNAS: Coluna[] = [
  {
    titulo: 'Estética Facial',
    vertical: 'Vertical / 01',
    itens: [
      {
        index: '01',
        nome: 'Harmonização Facial',
        categoria: 'Procedimento combinado',
        pov: 'Ciclo de decisão lento, paciente atravessa 4 a 6 pontos de contato antes de agendar. Funil trabalha educação primeiro, oferta depois.',
      },
      {
        index: '02',
        nome: 'Bioestimulador de Colágeno',
        categoria: 'Sculptra, Radiesse, Ellansé',
        pov: 'Lead chega cru, requer briefing visual sobre como o estímulo age na derme. Criativo informativo bate criativo de oferta.',
      },
      {
        index: '03',
        nome: 'Toxina Botulínica',
        categoria: 'Recorrência clínica',
        pov: 'Sazonalidade dupla, janeiro e julho. Ticket médio modesto, recorrência alta. Pipeline trabalha lifetime, não venda única.',
      },
      {
        index: '04',
        nome: 'Preenchimento Labial',
        categoria: 'Ácido hialurônico',
        pov: 'Avatar jovem, ciclo curto, decisão visual. Antes e depois rege a conversão. Pode rodar com criativo gerado dentro da clínica.',
      },
      {
        index: '05',
        nome: 'Fios de Sustentação',
        categoria: 'PDO, Mint, Silhouette',
        pov: 'Paciente educada, ticket alto, decisão racional. Conteúdo de profundidade ganha de oferta agressiva. Funil de longo curso.',
      },
    ],
  },
  {
    titulo: 'Estética Corporal',
    vertical: 'Vertical / 02',
    itens: [
      {
        index: '01',
        nome: 'Lipo HD',
        categoria: 'Lipoescultura',
        pov: 'Ticket alto, decisão de 3 a 6 meses. Funil long-form, retargeting consultivo, bloqueio de público abaixo de critério.',
      },
      {
        index: '02',
        nome: 'Criolipólise',
        categoria: 'Pacote multi-sessão',
        pov: 'Pipeline calibrado para custo por sessão, não por lead. Combo de protocolos eleva ticket sem aumentar criativo.',
      },
      {
        index: '03',
        nome: 'Radiofrequência Microagulhada',
        categoria: 'Tightening corporal',
        pov: 'Buyer mais maduro, conteúdo técnico converte. Ad creative com fluxograma do procedimento performa acima do antes e depois.',
      },
      {
        index: '04',
        nome: 'Implante Capilar FUE',
        categoria: 'Tricologia avançada',
        pov: 'Avatar masculino predominante. Decisão racional, comparação técnica, expectativa de consulta pré-cirurgia. Funil consultivo.',
      },
    ],
  },
  {
    titulo: 'Odontologia & Saúde',
    vertical: 'Vertical / 03',
    itens: [
      {
        index: '01',
        nome: 'Facetas e Lentes',
        categoria: 'Estética dental',
        pov: 'Categoria visual por excelência. Antes e depois é o ativo principal, captação clínica em alta resolução é não-negociável.',
      },
      {
        index: '02',
        nome: 'Clareamento Dental',
        categoria: 'Procedimento entry-level',
        pov: 'Abre relacionamento de baixa fricção. Atribuição cruza para ortodontia e implante nos meses seguintes.',
      },
      {
        index: '03',
        nome: 'Implante Dentário',
        categoria: 'Reabilitação',
        pov: 'Lead de alto valor, decisão familiar. Pipeline trabalha confiança via consultório, não via desconto. CRM é parte da campanha.',
      },
      {
        index: '04',
        nome: 'Reabilitação Oral Completa',
        categoria: 'Protocolo amplo',
        pov: 'Ticket alto, decisão de meses. Funil consultivo com conteúdo de protocolo dental, paciente comparando opções.',
      },
    ],
  },
]

const ease = [0.16, 1, 0.3, 1] as const

export function Resultados() {
  return (
    <section id="catalogo" className="relative w-full overflow-hidden bg-canvas py-24 lg:py-36">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease }}
          className="flex flex-wrap items-baseline gap-x-6 gap-y-2"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-clay">
            Catálogo Clínico / 03
          </span>
          <span aria-hidden className="hidden h-px flex-1 bg-whisper sm:block" />
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-stone">
            Estética. Saúde. Sorriso.
          </span>
        </motion.div>

        <div className="mt-14 grid grid-cols-12 gap-x-6 gap-y-10 lg:gap-x-10">
          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, ease, delay: 0.1 }}
            className="col-span-12 font-display text-[clamp(2.25rem,5.4vw,4.5rem)] font-medium leading-[1.02] tracking-[-0.018em] text-ink lg:col-span-7"
            style={{ fontVariationSettings: '"opsz" 144, "SOFT" 100' }}
          >
            Sabemos vender o que a clínica <span className="italic">entrega</span>.
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease, delay: 0.3 }}
            className="col-span-12 lg:col-span-5 lg:pt-2"
          >
            <p className="text-[1.05rem] leading-[1.7] text-ink/75 lg:text-[1.1rem]">
              Cada protocolo tem ciclo de decisão próprio, paciente-avatar
              próprio, sazonalidade própria. A campanha que vende harmonização
              facial não vende implante dentário, e a Veromidia opera essa
              diferença há oito anos.
            </p>
          </motion.div>
        </div>
      </div>

      <Marquee items={MARQUEE_TOP} direction="left" className="mt-20 lg:mt-28" />
      <Marquee items={MARQUEE_BOTTOM} direction="right" className="mt-3" />

      <div className="mx-auto mt-20 max-w-[1440px] px-6 lg:mt-28 lg:px-12">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease }}
          className="flex items-baseline justify-between border-b border-whisper pb-4"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink">
            Por especialidade
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-stone">
            Hover para abrir
          </span>
        </motion.div>

        <div className="mt-10 grid grid-cols-12 gap-x-6 gap-y-14 lg:gap-x-10">
          {COLUNAS.map((col, ci) => (
            <Coluna key={col.titulo} coluna={col} colIndex={ci} />
          ))}
        </div>
      </div>

      <div className="mx-auto mt-24 max-w-[1440px] px-6 lg:mt-32 lg:px-12">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.9, ease }}
          className="max-w-[68ch] font-display text-[clamp(1.4rem,2.4vw,2rem)] font-medium leading-[1.35] text-ink/85"
          style={{ fontVariationSettings: '"opsz" 96, "SOFT" 100' }}
        >
          A campanha que vende{' '}
          <span className="italic text-clay">harmonização</span> não vende{' '}
          <span className="italic text-clay">implante</span>. Saber a
          diferença, com nome e protocolo, é a operação.
        </motion.p>
      </div>
    </section>
  )
}

function Coluna({ coluna, colIndex }: { coluna: Coluna; colIndex: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease, delay: colIndex * 0.12 }}
      className="col-span-12 lg:col-span-4"
    >
      <div className="flex items-baseline justify-between border-b border-ink/15 pb-3">
        <h3
          className="font-display text-[1.4rem] font-medium leading-tight text-ink"
          style={{ fontVariationSettings: '"opsz" 144, "SOFT" 100' }}
        >
          {coluna.titulo}
        </h3>
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-stone">
          {coluna.vertical}
        </span>
      </div>

      <ul className="mt-2">
        {coluna.itens.map((item, i) => (
          <ItemProtocolo key={item.nome} item={item} delay={colIndex * 0.12 + i * 0.05} />
        ))}
      </ul>
    </motion.div>
  )
}

function ItemProtocolo({ item, delay }: { item: Item; delay: number }) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease, delay }}
      className="group cursor-default border-b border-whisper transition-colors hover:bg-surface/60"
    >
      <div className="grid grid-cols-12 items-baseline gap-x-3 px-1 py-5">
        <span className="col-span-2 font-mono text-[10px] uppercase tracking-[0.16em] text-stone transition-colors group-hover:text-clay">
          {item.index}
        </span>
        <div className="col-span-10">
          <h4
            className="font-display text-[1.25rem] font-medium leading-[1.15] text-ink transition-transform duration-300 group-hover:translate-x-1"
            style={{ fontVariationSettings: '"opsz" 144, "SOFT" 100' }}
          >
            {item.nome}
          </h4>
          <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.16em] text-clay/85">
            {item.categoria}
          </span>
          <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 ease-out group-hover:grid-rows-[1fr]">
            <div className="overflow-hidden">
              <p className="pt-3 text-[0.92rem] leading-[1.55] text-ink/75">
                {item.pov}
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.li>
  )
}

function Marquee({
  items,
  direction,
  className = '',
}: {
  items: string[]
  direction: 'left' | 'right'
  className?: string
}) {
  const doubled = [...items, ...items]
  return (
    <div
      aria-hidden
      className={'pointer-events-none relative flex w-full overflow-hidden ' + className}
    >
      <div
        className="flex shrink-0 items-center gap-12 whitespace-nowrap"
        style={{
          animation: `${direction === 'left' ? 'vrm-marquee-l' : 'vrm-marquee-r'} 60s linear infinite`,
        }}
      >
        {doubled.map((label, i) => (
          <span key={`${label}-${i}`} className="flex shrink-0 items-center gap-12">
            <span
              className="font-display text-[clamp(1.75rem,3.5vw,3rem)] font-medium leading-none text-ink/80"
              style={{ fontVariationSettings: '"opsz" 144, "SOFT" 100' }}
            >
              {label}
            </span>
            <span aria-hidden className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-clay" />
          </span>
        ))}
      </div>

      <style jsx>{`
        @keyframes vrm-marquee-l {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }
        @keyframes vrm-marquee-r {
          0% {
            transform: translate3d(-50%, 0, 0);
          }
          100% {
            transform: translate3d(0, 0, 0);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          div > div {
            animation: none !important;
          }
        }
      `}</style>
    </div>
  )
}
