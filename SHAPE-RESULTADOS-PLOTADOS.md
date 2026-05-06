# Shape Brief: Seção "Resultados Plotados"

> Status: confirmado, pronto para implementação.
> Localização na página: seção 7.3 do DESIGN.md.
> Função: peça central de prova. A seção que diferencia Veromidia de qualquer agência genérica.

## Objetivo

Provar competência mensurável em 8 segundos de scan. O visitante vê o gráfico antes de ler qualquer texto. O gráfico sozinho deve transmitir: "essa agência mede, plota, e tem clientes reais com performance real."

## O que NÃO é

- Não é um dashboard
- Não é um carrossel de cases
- Não é uma lista de logos
- Não é uma timeline de crescimento mês a mês
- Não é um número grande seguido de label pequena (hero metric template)

## Information Architecture

Hierarquia de leitura, em ordem visual de impacto:

1. Eyebrow numerada da seção ("PROVA / 04")
2. Headline editorial Fraunces (à esquerda)
3. Métricas reais plotadas no gráfico (à direita, dominante)
4. Legenda discreta dos eixos
5. Descrição do que está sendo medido (parágrafo curto)
6. Fonte e período (footnote final)

## Visual Structure

### Layout desktop

- Container 1320px max-width
- Split 4/8: bloco título à esquerda em 4 colunas, gráfico à direita em 8 colunas
- Padding vertical da seção: clamp(5rem, 10vw, 9rem)
- Gap entre bloco título e gráfico: 64px

### Bloco título (esquerda)

- **Eyebrow:** "PROVA / 04" em Geist Mono 0.75rem uppercase Vero Crimson tracked +0.06em
- **Headline:** "Cada cliente plotado em ROAS e volume." em Fraunces clamp(2.25rem, 4vw, 3.5rem) weight 500, tracking -0.02em, line-height 1.05
- **Description (max 280 caracteres):** "Eixo horizontal mostra leads qualificados por mês. Eixo vertical mostra ROAS médio do trimestre. Cada ponto é uma rede ou clínica que opera com a Veromidia hoje."
- Tudo em coluna estreita, alinhado à esquerda, line-height generoso (1.6 no body)
- Margem entre headline e description: 24px
- Sticky position no scroll opcional (desktop apenas), permite que o título permaneça visível enquanto o gráfico domina o lado direito

### Bloco gráfico (direita)

**Dimensões:**
- Aspect ratio 4:3 dentro das 8 colunas
- Padding interno: 24px top, 80px right (espaço para wordmarks), 60px bottom (espaço para labels), 40px left

**Eixos:**
- Eixo X horizontal na base. Eixo Y vertical na esquerda
- Stroke 1px Axis Graph (rgba(26, 23, 20, 0.12))
- 4 ticks no eixo X: 0, 1k, 2k, 3.5k+ leads/mês
- 4 ticks no eixo Y: 0, 2x, 4x, 6x ROAS
- Labels dos ticks em Geist Mono 0.75rem Muted Stone tracked +0.06em
- Label do eixo X: "LEADS QUALIFICADOS / MÊS" abaixo do eixo
- Label do eixo Y: "ROAS MÉDIO" rotacionado 90deg à esquerda do eixo
- Grid lines opcionais (papel vegetal): apenas se densidade visual exigir, em Axis Graph com 0.06 opacity

**Pontos plotados (8 a 10 pontos no total):**
- 4 destacados em Vero Crimson com wordmark visível: Face Doctor, Doutor Clinic, Smile Skin, Doutor Colágeno
- 4 a 6 regulares em Charcoal Ink, sem wordmark (clínicas independentes anonimizadas por LGPD)
- Cada ponto: círculo de raio 5px (destacado) ou 3.5px (regular)
- Wordmark posicionado à direita do ponto, conectado por leader line de 14px em Axis Graph 0.18 opacity
- Wordmark em Geist Mono 0.85rem Charcoal Ink tracked +0.04em uppercase

**Footnote:**
- Abaixo do gráfico, em Geist Mono 0.7rem Muted Stone uppercase tracked +0.14em
- Texto: "FONTE / VEROMIDIA Q1 2026. CLÍNICAS INDEPENDENTES NÃO IDENTIFICADAS POR LGPD."

## Interaction Model

### Default state
Todos os pontos visíveis e estáticos. Nenhuma interação requerida para o conteúdo principal ser inteligível.

### Hover em ponto destacado (rede)
- Wordmark da rede aumenta para 1rem em 220ms ease-out
- Aparece tooltip discreto em Pure Surface com border 1px Whisper Border, padding 16px:
  - Linha 1: nome da rede em Fraunces 1.1rem
  - Linha 2: "X.XXX leads / Y.Yx ROAS" em Geist Mono 0.875rem
  - Linha 3: "ATENDIDA DESDE 20XX" em Geist Mono 0.7rem uppercase Muted Stone
- Ponto faz pulse leve (escala 1 a 1.15 a 1, 400ms ease-out)
- Cursor: default (pointer apenas se ação clickable existe)

### Hover em ponto regular (clínica independente)
- Tooltip sem nome próprio, apenas categoria: "CLÍNICA INDEPENDENTE"
- Métricas em formato de range para preservar anonimato: "1.2k a 1.5k leads / 4x a 5x ROAS"
- Mesmo estilo visual de tooltip

### Click
- Desktop: sem click action. A seção é informativa, não navegacional.
- Mobile: tap abre o tooltip persistente, fechado por tap fora ou em "x" discreto.

### Reduce motion
- Sem pulse, sem path drawing dos eixos
- Pontos surgem com fade simples em 200ms
- Tooltips aparecem instantaneamente sem transição

## Animation Choreography (entrada da seção)

Disparada quando a seção entra no viewport com threshold de 0.3 (30% visível).

| Tempo | Evento |
|---|---|
| t=0ms | Eixos começam a desenhar via path drawing (stroke-dasharray) |
| t=0–800ms | Animação dos eixos com cubic-bezier(0.16, 1, 0.3, 1) |
| t=400ms | Labels dos ticks fadem em (200ms ease-out, stagger 40ms entre ticks) |
| t=800ms | Pontos começam a surgir em cascade |
| t=800–1500ms | Cada ponto: scale 0 a 1 com spring (stiffness 110, damping 18), stagger 60ms |
| t=1200ms | Wordmarks dos pontos destacados fadem em (300ms ease-out) |
| t=1500ms | Loop perpetual de pulse opacidade nos 4 destacados (halo 0 a 0.4 a 0, 3s ease-in-out infinite, com delay decalado entre pontos para evitar pulso sincronizado) |

Total da entrada: aproximadamente 1.5s. Não é cinematic, é um teorema sendo demonstrado em ritmo legível.

## Mobile Behavior (< 768px)

- Layout colapsa para coluna única
- Bloco título primeiro, gráfico abaixo
- Gráfico mantém aspect ratio 4:3 mas ocupa 100% da largura
- Labels dos ticks reduzem para 0.65rem
- Wordmarks dos pontos destacados podem virar lista vertical numerada abaixo do gráfico se ficarem ilegíveis sobre o plot:
  - "01 / Doutor Clinic / 3.210 leads / 5.2x ROAS"
  - "02 / Face Doctor / 2.847 leads / 4.7x ROAS"
- Tooltip vira tap-to-open persistente, fechado por tap em "fechar" ou fora do tooltip

## Edge Cases

- **Sem dados ainda:** seção não renderiza. Em ambiente de demo / staging, usar dados marcados como `__STAGING__` com banner discreto Geist Mono em Vero Crimson.
- **Apenas 1 ou 2 pontos:** seção não renderiza. Mínimo 6 pontos para plotar com sentido visual.
- **Pontos sobrepostos:** offset visual de 4px com leader line, ou agrupamento "+2" em ponto numerado.
- **JS desabilitado:** SVG renderiza estático com todos os pontos visíveis sem animação.
- **Screen reader:** SVG tem `role="img"` e `aria-label` descritivo. Lista de pontos disponível em `<figcaption>` em texto puro.

## Implementation Notes

### Stack

- SVG inline no JSX, não imagem. Controle total de tipografia e cor via CSS.
- Coordenadas via viewBox com domínio matemático real. Exemplo: `viewBox="0 0 800 600"`, X em [0, 3500] mapeado para [40, 720] de pixel, Y em [0, 6] mapeado para [540, 24]
- Funções utilitárias `scaleX(value)` e `scaleY(value)` para conversão em um único lugar
- Animação via Motion (formerly framer-motion): `motion.line` para eixos, `motion.g` para pontos
- Tooltip via Radix Popover ou implementação custom com Floating UI
- Dados em arquivo separado: `data/clinicas.ts` exportando array tipado

### Estrutura de dados

```ts
type Plot = {
  id: string
  nome: string
  categoria: 'rede' | 'independente'
  leadsMensais: number
  roas: number
  desde: number
  destacado: boolean
}

const plots: Plot[] = [
  { id: 'face-doctor', nome: 'Face Doctor', categoria: 'rede', leadsMensais: 2847, roas: 4.7, desde: 2021, destacado: true },
  { id: 'doutor-clinic', nome: 'Doutor Clinic', categoria: 'rede', leadsMensais: 3210, roas: 5.2, desde: 2020, destacado: true },
  { id: 'smile-skin', nome: 'Smile Skin', categoria: 'rede', leadsMensais: 1980, roas: 4.1, desde: 2022, destacado: true },
  { id: 'doutor-colageno', nome: 'Doutor Colágeno', categoria: 'rede', leadsMensais: 2150, roas: 3.8, desde: 2023, destacado: true },
  // independentes anônimas em ranges
  { id: 'ind-01', nome: '', categoria: 'independente', leadsMensais: 1200, roas: 4.2, desde: 2022, destacado: false },
  { id: 'ind-02', nome: '', categoria: 'independente', leadsMensais: 850, roas: 3.6, desde: 2023, destacado: false },
  { id: 'ind-03', nome: '', categoria: 'independente', leadsMensais: 1640, roas: 4.8, desde: 2021, destacado: false },
]
```

> Os números acima são placeholders ilustrativos. Substituir por dados reais auditados pela equipe Veromidia antes do deploy de produção.

## Definition of Done

A seção está pronta para produção quando:

- Renderiza com dados reais auditados pela Veromidia
- Animação de entrada cumpre o cronograma de 1.5s
- Hover/tap funciona em desktop e mobile
- Reduce motion é respeitado
- Contraste AA mínimo nos labels e wordmarks
- SVG é acessível via screen reader com descrição textual completa
- Footnote da fonte está presente e atualizada para o trimestre vigente
