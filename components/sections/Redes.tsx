type Vertical = {
  categoria: string
  nivel: string
  resumo: string
  tags: string[]
}

const VERTICAIS: Vertical[] = [
  {
    categoria: 'Medicina Estética',
    nivel: 'Redes nacionais e clínicas independentes',
    resumo:
      'Atendimento de procedimentos estéticos faciais e corporais, com pipeline calibrado para ciclos de decisão de 30 a 180 dias e protocolos de alto valor.',
    tags: ['Harmonização Facial', 'Bioestimulador', 'Lipo HD', 'Toxina'],
  },
  {
    categoria: 'Odontologia Estética',
    nivel: 'Operações multi-unidade e consultórios premium',
    resumo:
      'Captação para reabilitação oral, lentes e clareamento, com criativo apoiado em registro clínico em alta resolução e consultório como ativo.',
    tags: ['Lentes', 'Implante', 'Clareamento', 'Reabilitação'],
  },
  {
    categoria: 'Tricologia & Capilar',
    nivel: 'Clínicas especializadas em tratamento avançado',
    resumo:
      'Funil consultivo para implante capilar e tratamentos de densidade, com avatar predominantemente masculino e decisão racional baseada em comparação técnica.',
    tags: ['Implante FUE', 'Densidade', 'Diagnóstico', 'Manutenção'],
  },
  {
    categoria: 'Bem-estar Clínico',
    nivel: 'Clínicas multidisciplinares e longevidade',
    resumo:
      'Pipeline para protocolos integrados de saúde estética, performance e longevidade, com paciente educada e ticket médio elevado.',
    tags: ['Performance', 'Longevidade', 'Detox', 'Suplementação'],
  },
]

export function Redes() {
  return (
    <section id="redes" className="relative w-full bg-surface py-24 lg:py-36">
      <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-x-6 gap-y-12 px-6 lg:gap-x-10 lg:px-12">
        <div className="col-span-12 flex items-baseline gap-6">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-clay">
            Quem opera com a Veromidia / 04
          </span>
          <span aria-hidden className="h-px flex-1 bg-whisper" />
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-stone">
            Redes e clínicas independentes
          </span>
        </div>

        <div className="col-span-12 lg:col-span-7">
          <h2
            className="font-display text-[clamp(2.25rem,5vw,4.25rem)] font-medium leading-[1.04] tracking-[-0.018em] text-ink"
            style={{ fontVariationSettings: '"opsz" 144, "SOFT" 100' }}
          >
            Quatro <span className="italic">verticais</span>, sete estados, uma vertical de operação.
          </h2>
        </div>

        <div className="col-span-12 lg:col-span-5 lg:pt-3">
          <p className="text-[1.05rem] leading-[1.7] text-ink/75">
            A Veromidia atende redes nacionais e clínicas independentes,
            organizadas pelo tipo de protocolo entregue à paciente. Os nomes
            dos parceiros não aparecem aqui por confidencialidade. Lista
            completa disponível em apresentação para decisores qualificados.
          </p>
        </div>

        <ul className="col-span-12 mt-6 divide-y divide-whisper border-y border-whisper">
          {VERTICAIS.map((v, i) => (
            <li
              key={v.categoria}
              className="group grid grid-cols-12 items-baseline gap-x-6 gap-y-3 py-8 transition-colors hover:bg-canvas/40 lg:gap-x-10 lg:py-10"
            >
              <div className="col-span-12 flex items-baseline gap-4 lg:col-span-5">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-stone">
                  0{i + 1}
                </span>
                <h3
                  className="font-display text-[clamp(1.5rem,3vw,2.5rem)] font-medium leading-[1.05] text-ink transition-transform duration-300 group-hover:translate-x-2"
                  style={{ fontVariationSettings: '"opsz" 144, "SOFT" 100' }}
                >
                  {v.categoria}
                </h3>
              </div>

              <div className="col-span-12 lg:col-span-7">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-clay">
                  {v.nivel}
                </span>
                <p className="mt-2 max-w-[58ch] text-[0.95rem] leading-[1.6] text-ink/75">
                  {v.resumo}
                </p>
                <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
                  {v.tags.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-[10px] uppercase tracking-[0.16em] text-stone"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="col-span-12 mt-6 flex flex-wrap items-baseline justify-between gap-4 border-t border-whisper pt-6">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-stone">
            Catálogo completo sob NDA
          </span>
          <a
            href="#contato"
            className="group inline-flex items-baseline gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-ink/85 transition-colors hover:text-clay"
          >
            Solicitar apresentação
            <span
              aria-hidden
              className="inline-block transition-transform duration-300 group-hover:translate-x-1"
            >
              {'→'}
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}
