import type { Metadata } from 'next'
import { Fraunces } from 'next/font/google'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import './globals.css'

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
  axes: ['SOFT', 'opsz'],
})

export const metadata: Metadata = {
  title: 'Veromidia. Tráfego clínico mensurável.',
  description:
    'Agência de tráfego pago especializada em saúde e estética. 8 anos. 70+ clientes ativos. Pipeline rastreado da impressão até a cadeira do consultório.',
  metadataBase: new URL('https://veromidia.com.br'),
  openGraph: {
    title: 'Veromidia. Tráfego clínico mensurável.',
    description:
      '70+ clientes ativos. 4 redes nacionais. Pipeline rastreado da impressão até a cadeira do consultório.',
    locale: 'pt_BR',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="pt-BR"
      className={`${fraunces.variable} ${GeistSans.variable} ${GeistMono.variable}`}
    >
      <body className="grain">{children}</body>
    </html>
  )
}
