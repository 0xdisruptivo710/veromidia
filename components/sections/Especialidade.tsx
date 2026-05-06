const STATS = [
  { value: 'Vertical', label: 'Única / Saúde &amp; Estética' },
  { value: '70+', label: 'Clínicas em operação' },
  { value: '08', label: 'Anos de catálogo clínico' },
  { value: '04', label: 'Redes nacionais ativas' },
]

export function Especialidade() {
  return (
    <section
      id="especialidade"
      className="relative w-full bg-surface py-24 lg:py-36"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-x-6 gap-y-12 px-6 lg:gap-x-10 lg:px-12">
        <div className="col-span-12 flex items-baseline gap-6">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-clay">
            Especialidade / 02
          </span>
          <span aria-hidden className="h-px flex-1 bg-whisper" />
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-stone">
            Vertical única
          </span>
        </div>

        <div className="col-span-12 lg:col-span-7">
          <h2
            className="font-display text-[clamp(2.25rem,5vw,4.25rem)] font-medium leading-[1.04] tracking-[-0.018em] text-ink"
            style={{ fontVariationSettings: '"opsz" 144, "SOFT" 100' }}
          >
            Oito anos olhando{' '}
            <span className="italic">só</span> para clínicas.
          </h2>
        </div>

        <div className="col-span-12 lg:col-span-5 lg:pt-3">
          <p className="text-[1.05rem] leading-[1.7] text-ink/75 lg:text-[1.1rem]">
            Não atendemos e-commerce, não atendemos imóvel, não atendemos
            infoproduto. Apenas clínicas de saúde e estética. Essa restrição
            é o diferencial.
          </p>
          <p className="mt-6 text-[1.05rem] leading-[1.7] text-ink/75 lg:text-[1.1rem]">
            Quem rastreia agendamento de procedimento estético há quase uma
            década entende o ciclo de decisão da paciente, o pico estacional
            de cada protocolo, o custo real por consulta avaliada e o que
            quebra na atribuição quando a clínica usa três sistemas de gestão
            diferentes em três unidades.
          </p>
        </div>

        <div className="col-span-12 mt-8 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-whisper pt-10 sm:grid-cols-4 lg:gap-x-10">
          {STATS.map((stat) => (
            <div key={stat.value} className="flex flex-col gap-2">
              <span
                className="font-display text-[2.5rem] font-medium leading-none text-ink"
                style={{ fontVariationSettings: '"opsz" 144, "SOFT" 100' }}
              >
                {stat.value}
              </span>
              <span
                className="font-mono text-[10px] uppercase leading-[1.5] tracking-[0.16em] text-stone"
                dangerouslySetInnerHTML={{ __html: stat.label }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
