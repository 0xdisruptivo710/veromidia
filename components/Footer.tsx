const NAV_LINKS = [
  { href: '#especialidade', label: 'Especialidade' },
  { href: '#catalogo', label: 'Catálogo' },
  { href: '#redes', label: 'Redes' },
  { href: '#stack', label: 'Stack' },
  { href: '#midia', label: 'Mídia' },
  { href: '#contato', label: 'Contato' },
]

const CONTATOS = [
  { label: 'E-mail', value: 'comercial@veromidia.com.br' },
  { label: 'Telefone', value: '+55 11 9 0000 0000' },
  { label: 'Endereço', value: 'São Paulo / SP' },
]

export function Footer() {
  return (
    <footer className="relative w-full border-t border-whisper bg-ink text-canvas">
      <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-x-6 gap-y-12 px-6 py-16 lg:gap-x-10 lg:px-12 lg:py-24">
        <div className="col-span-12 lg:col-span-5">
          <a href="#" className="inline-flex items-baseline gap-3">
            <span
              className="font-display text-[2.5rem] font-medium leading-none"
              style={{ fontVariationSettings: '"opsz" 144, "SOFT" 100' }}
            >
              <span className="italic">Vero</span>
              <span>midia</span>
              <span className="text-clay">.</span>
            </span>
          </a>
          <p className="mt-6 max-w-[42ch] text-[1rem] leading-[1.6] text-canvas/70">
            Tráfego pago especializado em saúde e estética. Operando desde
            2018 a partir de São Paulo.
          </p>

          <div aria-hidden className="mt-10 flex items-baseline gap-3">
            <svg width="36" height="36" viewBox="0 0 36 36" className="text-clay">
              <line x1="0" y1="34" x2="34" y2="34" stroke="currentColor" strokeWidth="1" />
              <line x1="2" y1="0" x2="2" y2="34" stroke="currentColor" strokeWidth="1" />
              <circle cx="2" cy="34" r="2" fill="currentColor" />
            </svg>
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-canvas/50">
              Origem / X=0, Y=0
            </span>
          </div>
        </div>

        <div className="col-span-6 lg:col-span-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-canvas/50">
            Navegação
          </span>
          <ul className="mt-5 space-y-3">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="font-sans text-[14px] text-canvas/85 transition-colors hover:text-canvas"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-6 lg:col-span-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-canvas/50">
            Contato direto
          </span>
          <ul className="mt-5 space-y-4">
            {CONTATOS.map((c) => (
              <li key={c.label}>
                <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-canvas/50">
                  {c.label}
                </span>
                <span
                  className="mt-1 block font-display text-[1.15rem] font-medium leading-tight text-canvas"
                  style={{ fontVariationSettings: '"opsz" 144, "SOFT" 100' }}
                >
                  {c.value}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-12 mt-8 flex flex-wrap items-baseline justify-between gap-4 border-t border-canvas/15 pt-6">
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-canvas/55">
            © 2026 Veromidia. Todos os dados em conformidade com a LGPD.
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-canvas/55">
            CNPJ XX.XXX.XXX / 0001-XX
          </span>
        </div>
      </div>
    </footer>
  )
}
