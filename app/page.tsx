import { Nav } from '@/components/Nav'
import { Hero } from '@/components/Hero'
import { Especialidade } from '@/components/sections/Especialidade'
import { Resultados } from '@/components/sections/Resultados'
import { Redes } from '@/components/sections/Redes'
import { Stack } from '@/components/sections/Stack'
import { Midia } from '@/components/sections/Midia'
import { Contato } from '@/components/sections/Contato'
import { Footer } from '@/components/Footer'

export default function Page() {
  return (
    <>
      <Nav />
      <main className="relative">
        <Hero />
        <Especialidade />
        <Resultados />
        <Redes />
        <Stack />
        <Midia />
        <Contato />
      </main>
      <Footer />
    </>
  )
}
