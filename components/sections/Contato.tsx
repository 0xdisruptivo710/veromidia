const FIELDS = [
  { name: 'nome', label: 'Nome', type: 'text', required: true, span: 6 },
  { name: 'clinica', label: 'Clínica ou rede', type: 'text', required: true, span: 6 },
  { name: 'funcao', label: 'Função', type: 'text', required: false, span: 6 },
  { name: 'telefone', label: 'Telefone', type: 'tel', required: true, span: 6 },
  { name: 'email', label: 'E-mail', type: 'email', required: true, span: 12 },
] as const

export function Contato() {
  return (
    <section id="contato" className="relative w-full bg-canvas py-24 lg:py-36">
      <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-x-6 gap-y-12 px-6 lg:gap-x-10 lg:px-12">
        <div className="col-span-12 flex items-baseline gap-6">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-clay">
            Contato / 07
          </span>
          <span aria-hidden className="h-px flex-1 bg-whisper" />
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-stone">
            Resposta em até 24h úteis
          </span>
        </div>

        <div className="col-span-12 lg:col-span-7">
          <h2
            className="font-display text-[clamp(2.5rem,6vw,5rem)] font-medium leading-[1.02] tracking-[-0.018em] text-ink"
            style={{ fontVariationSettings: '"opsz" 144, "SOFT" 100' }}
          >
            Vamos <span className="italic">plotar</span> sua próxima campanha.
          </h2>
          <p className="mt-7 max-w-[58ch] text-[1.05rem] leading-[1.7] text-ink/75">
            Conversa inicial dura 30 minutos. Diagnóstico de funil, leitura
            do tracking atual e proposta de pipeline na primeira semana.
            Sem PowerPoint genérico, sem promessa redonda.
          </p>
        </div>

        <form className="col-span-12 mt-6 grid grid-cols-12 gap-x-6 gap-y-9 lg:mt-2">
          {FIELDS.map((field) => (
            <div
              key={field.name}
              className={
                field.span === 12 ? 'col-span-12' : 'col-span-12 sm:col-span-6'
              }
            >
              <label
                htmlFor={field.name}
                className="font-mono text-[10px] uppercase tracking-[0.18em] text-stone"
              >
                {field.label}
              </label>
              <input
                id={field.name}
                name={field.name}
                type={field.type}
                required={field.required}
                className="mt-2 block w-full border-b border-ink/40 bg-transparent py-3 font-sans text-[1rem] text-ink outline-none transition-colors focus:border-clay placeholder:text-stone/50"
                autoComplete="off"
              />
            </div>
          ))}

          <div className="col-span-12">
            <label
              htmlFor="mensagem"
              className="font-mono text-[10px] uppercase tracking-[0.18em] text-stone"
            >
              Mensagem (opcional)
            </label>
            <textarea
              id="mensagem"
              name="mensagem"
              rows={3}
              className="mt-2 block w-full resize-none border-b border-ink/40 bg-transparent py-3 font-sans text-[1rem] text-ink outline-none transition-colors focus:border-clay"
            />
          </div>

          <div className="col-span-12 mt-6 flex flex-wrap items-center justify-between gap-6 border-t border-whisper pt-8">
            <span className="font-mono text-[10px] uppercase leading-[1.6] tracking-[0.18em] text-stone">
              Os dados ficam apenas com a Veromidia, em conformidade com a LGPD.
            </span>
            <button
              type="submit"
              className="group inline-flex items-center gap-3 bg-clay px-7 py-[0.95rem] font-mono text-[12px] font-medium uppercase tracking-[0.18em] text-canvas transition-[filter,background] duration-200 hover:bg-clay-deep hover:saturate-[0.94] active:translate-y-px"
            >
              Enviar
              <span
                aria-hidden
                className="inline-block transition-transform duration-300 group-hover:translate-x-1"
              >
                {'→'}
              </span>
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}
