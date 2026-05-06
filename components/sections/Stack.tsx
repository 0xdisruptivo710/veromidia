type Node = {
  id: string
  index: string
  titulo: string
  descricao: string
}

const NODES: Node[] = [
  {
    id: 'evento',
    index: '01',
    titulo: 'Captura de evento',
    descricao: 'Formulário, click, ligação, agendamento na recepção',
  },
  {
    id: 'capi',
    index: '02',
    titulo: 'Meta Conversion API',
    descricao: 'Server-side, deduplicado contra Pixel, com EMQ alto',
  },
  {
    id: 'mcp',
    index: '03',
    titulo: 'MCP / orquestração',
    descricao: 'Pipeline padronizado entre CRM da clínica e plataformas',
  },
  {
    id: 'gov',
    index: '04',
    titulo: 'APIs governamentais',
    descricao: 'Validação de CPF e cruzamento LGPD-compliant',
  },
  {
    id: 'crm',
    index: '05',
    titulo: 'Atribuição no CRM',
    descricao: 'Lead chega na clínica com origem, criativo e custo associado',
  },
]

export function Stack() {
  return (
    <section id="stack" className="relative w-full bg-canvas py-24 lg:py-36">
      <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-x-6 gap-y-12 px-6 lg:gap-x-10 lg:px-12">
        <div className="col-span-12 flex items-baseline gap-6">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-clay">
            Stack / 05
          </span>
          <span aria-hidden className="h-px flex-1 bg-whisper" />
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-stone">
            Pipeline LGPD-compliant
          </span>
        </div>

        <div className="col-span-12 lg:col-span-5">
          <h2
            className="font-display text-[clamp(2.25rem,5vw,4.25rem)] font-medium leading-[1.04] tracking-[-0.018em] text-ink"
            style={{ fontVariationSettings: '"opsz" 144, "SOFT" 100' }}
          >
            Não rodamos campanhas no <span className="italic">escuro</span>.
          </h2>
          <p className="mt-7 text-[1.05rem] leading-[1.7] text-ink/75">
            Cada lead é rastreado da impressão de criativo até o agendamento
            confirmado, com integração via MCP, Meta Conversion API e validação
            cruzada por APIs governamentais brasileiras.
          </p>
          <p className="mt-5 text-[1.05rem] leading-[1.7] text-ink/75">
            LGPD nativa, dedup via EMQ, atribuição multi-touch que sobrevive a
            ITP e rastreio iOS. Tudo plotado, tudo auditável.
          </p>
        </div>

        <div className="col-span-12 lg:col-span-7 lg:pl-6">
          <ol className="relative space-y-3">
            {NODES.map((node, i) => (
              <li
                key={node.id}
                className="group relative flex items-start gap-5 border border-whisper bg-surface/60 p-5 transition-colors hover:border-clay/40 hover:bg-surface lg:p-6"
              >
                <span
                  className="font-display text-[2.25rem] font-medium leading-none text-clay/80 transition-colors group-hover:text-clay"
                  style={{ fontVariationSettings: '"opsz" 144, "SOFT" 100' }}
                >
                  {node.index}
                </span>
                <div className="flex-1 pt-1">
                  <h3 className="font-mono text-[12px] uppercase tracking-[0.18em] text-ink">
                    {node.titulo}
                  </h3>
                  <p className="mt-2 max-w-[60ch] text-[0.95rem] leading-[1.55] text-ink/75">
                    {node.descricao}
                  </p>
                </div>
                {i < NODES.length - 1 && (
                  <span
                    aria-hidden
                    className="absolute -bottom-3 left-[2.4rem] h-3 w-px bg-whisper lg:left-[2.7rem]"
                  />
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
