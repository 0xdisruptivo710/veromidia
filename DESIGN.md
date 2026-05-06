# Design System: Veromidia

> Agência de tráfego pago especializada em saúde e estética. 8 anos no mercado. 70+ clientes ativos. Atende redes como Face Doctor, Doutor Clinic, Smile Skin, Doutor Colágeno.
>
> Este documento é a fonte única de verdade para geração de telas no Google Stitch e implementação subsequente. Toda decisão visual passa por aqui.

## 1. Visual Theme & Atmosphere

**Categoria:** Editorial Clínico Mensurável.

A página é uma publicação de performance, não um portfólio de agência. A atmosfera mistura três mundos que normalmente se anulam:

1. Revista impressa de alta gama (papel ósseo, tipografia de bibliografia, hierarquia silenciosa)
2. Laboratório de medição (eixos cartesianos visíveis, grades de papel vegetal, dados plotados como ornamento)
3. Confiança clínica (espaço respirado, paleta restrita, zero gimmicks)

**Calibração de gosto:**

- Density: 4 (daily-balanced, com folga generosa entre seções)
- Variance: 8 (offset asimétrico, hero deslocado, blocos editoriais que se recusam a alinhar como cards de SaaS)
- Motion: 6 (fluid CSS com spring physics controlado, sem coreografia exagerada)

**O que a página NUNCA deve transmitir:** agência criativa colorida com gradiente roxo, healthtech corporativa branco-teal, SaaS dashboard escuro com glow neon, "marketing digital genérico de Instagram".

## 2. Color Palette & Roles

Paleta deliberadamente restrita. Monocromia quente neutra mais um único acento clínico.

| Nome | Hex | Função |
|---|---|---|
| **Bone Cream** | `#F4EFE6` | Canvas principal, background base |
| **Pure Surface** | `#FAF7F1` | Cards, containers, áreas elevadas |
| **Charcoal Ink** | `#1A1714` | Tipografia primária, warm dark, jamais pure black |
| **Muted Stone** | `#6B6259` | Tipografia secundária, descrições, metadata |
| **Whisper Border** | `rgba(26, 23, 20, 0.08)` | Bordas estruturais 1px, divisores |
| **Axis Graph** | `rgba(26, 23, 20, 0.12)` | Linhas dos eixos X/Y, grade de papel vegetal |
| **Vero Crimson** | `#B8312A` | Acento único: CTAs, focus rings, pontos de dado destacados, capitulares editoriais |

**Regras:**

- Saturação do acento: 63%, dentro do limite (<80%)
- Zero gradientes em texto. Zero glows neon. Zero pure black `#000000` ou pure white `#FFFFFF`
- Vero Crimson aparece em no máximo 8 a 10% da área visual de qualquer tela
- Dark mode opcional usaria `#1A1714` como canvas e `#F4EFE6` como tinta. O acento permanece Vero Crimson. Não criar variantes adicionais de paleta.

## 3. Typography Rules

Pareamento editorial deliberado. Serif distintivo no display, sans-serif premium no corpo, mono para dados.

**Display: Fraunces** (variable font Google Fonts)

- Optical Size 144, Soft 50, Weight 400 a 700
- Track-tight ( -0.02em em headlines grandes)
- Hierarquia construída por peso e cor, não apenas por tamanho
- Capitulares (drop caps) em Vero Crimson permitidas para abertura de seção
- Fraunces é permitido aqui porque o contexto é editorial. Em dashboards internos ou ferramentas de cliente, NUNCA usar serif.

**Body: Geist Sans**

- Weight 400 regular, 500 medium para ênfase
- Line-height 1.6, letter-spacing 0
- Largura máxima de coluna: 65 caracteres
- Cor padrão: Charcoal Ink. Cor secundária: Muted Stone

**Mono: Geist Mono**

- Weight 400, 500
- Uso obrigatório para: métricas numéricas, IDs de campanha, datas, código, labels dos eixos X/Y, metadata de seção
- Pode aparecer inline no corpo com tamanho 0.92em e cor Muted Stone

**Escala tipográfica (base 16px):**

- Hero display: `clamp(3.5rem, 8vw, 7rem)` Fraunces 500
- Section title: `clamp(2.25rem, 4vw, 3.5rem)` Fraunces 500
- Subsection title: `clamp(1.5rem, 2.5vw, 2rem)` Fraunces 500
- Lead body: `1.25rem` Geist 400
- Body: `1rem` Geist 400
- Caption / metadata: `0.875rem` Geist Mono 400 uppercase tracked +0.04em

**Banidos:**

- Inter, Roboto, system-ui, Arial em qualquer contexto
- Times New Roman, Georgia, Garamond, Palatino (serifs genéricos)
- Gradiente em texto via background-clip
- Italic decorativo para "estilo"

## 4. Signature Motif: Eixos X e Y

A assinatura visual da Veromidia. Não é um gráfico isolado, é um motivo recorrente que costura a página inteira.

**Aparições:**

- **Hero:** linhas de eixo finas (1px Axis Graph) emergindo do canto inferior direito do split visual, com 2 ou 3 ticks discretos. Não dominam, sugerem.
- **Seção "Resultados Plotados":** eixos completos com pontos de dado reais. Cada ponto representa uma rede cliente. Eixo X = volume mensal de leads qualificados, eixo Y = ROAS (ou outra métrica decidida pela Veromidia).
- **Seção "Redes que atendemos":** wordmarks textuais das redes posicionados como pontos plotados em mini-eixos discretos, não como grid de logos.
- **Footer:** minúsculo eixo de origem (cruzamento X=0, Y=0) em Vero Crimson como pontuação visual final.

**Especificação técnica:**

- Linhas dos eixos: 1px solid Axis Graph
- Ticks: 8px de comprimento, 1px, Axis Graph
- Labels: Geist Mono 0.75rem uppercase, Muted Stone, tracked +0.06em
- Pontos plotados: 8px círculo, Vero Crimson nos destacados, Charcoal Ink nos regulares
- Animação de entrada: ao entrar no viewport, eixos desenham (path drawing) em 800ms ease-out, depois pontos surgem em cascade stagger de 60ms
- Implementar via SVG inline ou Canvas controlado. Nunca usar bibliotecas de chart prontas que carregam estética genérica (Chart.js, Recharts default, etc).

## 5. Component Stylings

### Buttons

- **Primary:** fundo Vero Crimson, texto Bone Cream, padding 1rem 2rem, border-radius 4px (sutil, não pílula), font Geist 500 0.95rem uppercase tracked +0.04em
- Hover primary: brilho desce 4% (não escurece, dessatura levemente)
- Active primary: `translate(0, 1px)`, sem outer glow
- **Secondary:** ghost com border 1px Charcoal Ink, hover preenche Charcoal Ink com texto Bone Cream
- **Tertiary / link:** underline com text-underline-offset 4px, decoration-thickness 1px, cor Vero Crimson

### Cards

- Use somente quando elevation comunica hierarquia real (case studies pontuais, depoimentos com peso)
- Background Pure Surface, border 1px Whisper Border, border-radius 8px (não 24px, não pílula), padding 2rem
- Shadow tinted warm: `0 1px 2px rgba(26,23,20,0.04), 0 8px 24px rgba(26,23,20,0.06)`
- Para listagens densas (redes atendidas, serviços, fases de processo): NÃO usar cards. Usar divisores border-top 1px Whisper Border com padding vertical generoso.
- Nested cards: proibido absoluto.

### Inputs (formulário de contato)

- Label acima do input em Geist Mono 0.75rem uppercase Muted Stone tracked +0.06em
- Input: background transparent, border-bottom 1px Charcoal Ink, padding 0.75rem 0, font Geist 1rem
- Focus: border-bottom 2px Vero Crimson, sem outline, sem box-shadow
- Error: texto Geist 0.85rem Vero Crimson abaixo, sem ícone
- Sem floating labels. Sem rounded corners no input. Sem placeholder cinza claro fingindo de label.

### Loaders

- Skeleton matching exato do layout final, animação shimmer com gradiente Whisper Border, cycle 1.6s
- Nunca circular spinner

### Empty States

- Composição editorial com tipografia Fraunces 1.5rem e instrução clara em Geist body
- Para "sem resultados ainda": ilustração de eixos X/Y vazios com label "aguardando dados"

## 6. Layout Principles

**Container:** max-width 1320px com padding lateral `clamp(1.5rem, 5vw, 4rem)`. Centralizado.

**Grid:** CSS Grid 12 colunas com gap 24px. Nunca calc() em flex para fingir grid.

**Asymmetry:** o hero, seções de prova e seções de processo usam splits 7/5, 5/7, 8/4. Nunca 6/6 simétrico.

**Vertical rhythm:** seções com padding vertical `clamp(5rem, 10vw, 9rem)`. Entre subseções, `clamp(2rem, 4vw, 3.5rem)`.

**Margens editoriais:** primeira coluna pode ficar deliberadamente vazia em algumas seções, criando margem de revista.

**Banidos:**

- Hero centralizado (variance 8 não permite)
- Grid de 3 cards iguais para "features" ou "serviços"
- Nested cards
- Wrappers desnecessários ao redor de tudo
- `h-screen` (usar `min-h-[100dvh]`)
- Overlapping de texto sobre imagem ou texto sobre texto

## 7. Page Sections (estrutura específica da landing Veromidia)

Ordem deliberada. Cada seção tem propósito.

### 7.1 Hero

**Layout:** split 7/5. Texto à esquerda ocupando 7 colunas. À direita, 5 colunas com mini-eixo X/Y plotando 4 pontos (wordmarks de redes top em Geist Mono).

**Headline (Fraunces clamp display):**

> Tráfego que entende [foto inline 32px círculo] estética desde [foto inline 32px círculo] 2018.

A primeira foto inline é detalhe clínico (mão com procedimento, frasco de produto, instrumento). A segunda é fachada de clínica icônica. Ambas tratadas com leve grão e tom warm para casar com Bone Cream.

**Sub-headline (Geist 1.25rem Muted Stone, max 65ch):**

> 70+ clientes ativos. 4 redes nacionais. Pipeline rastreado da impressão até a cadeira do consultório.

**CTA único:** "Conversar com a Veromidia" (Vero Crimson). Sem secondary "Saber mais". Sem indicador de scroll. Sem chevron animado.

**Decoração:** linhas de eixo finas no canto inferior do bloco da direita, sugerindo o motivo que se desenvolve adiante.

### 7.2 Especialidade (saúde e estética)

**Layout:** texto editorial em coluna estreita à direita (5 colunas), eixo X/Y vazio à esquerda preenchendo enquanto o leitor avança.

**Conteúdo:**

- Bloco 1: por que vertical única. 8 anos olhando só para clínicas. O que muda na execução.
- Bloco 2: anatomia de uma campanha de estética que converte (3 a 4 frases editoriais, não bullet points).

### 7.3 Resultados Plotados (a peça central)

**Layout:** full-bleed dentro do container. Título à esquerda em 4 colunas, gráfico X/Y dominante à direita em 8 colunas.

**Gráfico:** eixos completos. X = volume mensal de leads qualificados. Y = ROAS. Cada ponto é uma rede cliente, com wordmark em Geist Mono 0.85rem ao lado. 4 ou 5 pontos destacados em Vero Crimson, demais em Charcoal Ink.

**Redes a plotar:**

- Face Doctor (rede de medicina estética)
- Doutor Clinic (rede de medicina estética)
- Smile Skin (rede odonto e estética)
- Doutor Colágeno (rede de bem-estar)
- Mais 3 a 5 nomes que a Veromidia atende

**Regra de números:** os valores reais devem ser preenchidos pela Veromidia. Nunca usar números fake redondos como 99% ou 50%. Usar valores granulares reais como 2.847 leads / 4.7x ROAS / 312% incremento.

### 7.4 Redes que atendemos

**Layout:** lista editorial vertical, cada rede em uma linha com divisor border-top 1px Whisper Border. NÃO grid de logos em grayscale.

**Cada linha contém:**

- Wordmark da rede em Fraunces 1.75rem (nome textual, não logo bitmap importado)
- Categoria em Geist Mono 0.75rem uppercase Muted Stone (ex: "MEDICINA ESTÉTICA", "ODONTOLOGIA")
- 1 frase editorial sobre a parceria, máximo 90 caracteres
- Métrica destacada à direita em Geist Mono 1.25rem Vero Crimson

**Hover:** wordmark translate-x 8px com easing 220ms, métrica fade-in. Sem outras animações.

### 7.5 Stack Tecnológica

**Layout:** split 5/7. Texto à esquerda com manifesto técnico curto. Diagrama à direita.

**Diagrama do pipeline real de tracking (não buzzwords):**

1. Captura de evento (formulário, click, ligação, agendamento)
2. MCP / Conversion API Meta
3. Google Ads enhanced conversions
4. Cruzamento com APIs governamentais brasileiras (validação CPF, infraestrutura LGPD-compliant)
5. Atribuição final no CRM da clínica

Cada nó do diagrama é um retângulo com border 1px Whisper Border e label em Geist Mono. Linhas conectoras em Axis Graph. Pontos de medição em Vero Crimson.

**Manifesto técnico (Geist body):**

> Não rodamos campanhas no escuro. Cada lead é rastreado da impressão até o agendamento, com integração via MCP, Meta Conversion API e validação pelas APIs governamentais brasileiras. LGPD nativa.

### 7.6 Mídia e Conteúdo

**Layout:** strip horizontal full-bleed com 4 frames de vídeo posicionados em offset vertical (não alinhados em linha reta). Texto ao lado, à esquerda.

**Frames:** 4 vídeos reais de clientes (formato vertical 9:16 ou 4:5), cada um com aspect ratio mantido, border-radius 8px, sem play button overlay genérico. Hover faz play silencioso.

**Texto:**

> Equipe própria de social media. Captação presencial nas clínicas, roteirização baseada em dados de campanha, edição em ritmo semanal. Não terceirizamos o conteúdo do cliente.

### 7.7 Como trabalhamos (processo)

**Layout:** timeline vertical com 4 fases. Numeração em Fraunces 4rem Vero Crimson como capitular. Descrição em Geist body à direita.

**Fases sugeridas:**

01. Diagnóstico de funil e setup de tracking ponta a ponta
02. Estruturação de campanhas e produção de criativos
03. Captação e edição de mídia recorrente
04. Otimização semanal com leitura de eixos e ajustes de pipeline

### 7.8 CTA Final / Contato

**Layout:** seção ampla com formulário inline editorial. Sem card. Sem container destacado.

**Headline (Fraunces):**

> Vamos plotar sua próxima campanha.

**Form fields (5):** nome, clínica ou rede, função, telefone, mensagem opcional. Estilo de input definido em Components. Sem captcha visível, sem labels obrigatórios em vermelho com asterisco.

**Submit:** botão Vero Crimson "Enviar". Abaixo, em Geist Mono 0.75rem Muted Stone uppercase, "Resposta em até 24h úteis".

### 7.9 Footer

**Layout:** simples, 3 colunas. Wordmark Veromidia em Fraunces 2rem à esquerda. Centro: navegação interna (Especialidade, Resultados, Redes, Stack, Contato). Direita: contatos diretos (e-mail, telefone, endereço).

**Decoração:** mini eixo de origem (cruzamento X=0, Y=0) em Vero Crimson abaixo do wordmark.

## 8. Motion & Interaction

**Engine:** CSS transitions com easing exponencial. Para animações orquestradas, Framer Motion ou GSAP com spring physics (`stiffness: 100, damping: 20`).

**Princípios:**

- Animar exclusivamente `transform` e `opacity`. Nunca top, left, width, height
- Stagger reveals em listas (cascade 60ms a 90ms entre itens)
- Path drawing nos eixos X/Y ao entrar no viewport (800ms ease-out)
- Pontos plotados surgem após eixos, com bounce sutil (spring damping 24)
- Hover em links: underline cresce da esquerda para a direita em 220ms
- Hover em rede listada: nome translate-x 8px, métrica fade-in
- Sem parallax pesado. Sem scroll-jacking. Sem confetti. Sem cinematic exagerado de hero.

**Perpetual micro-loops:** apenas em pontos de dado destacados (pulse de 0.95 a 1 a 0.95 escala, 3s ease-in-out infinite). Em mais nada.

## 9. Responsive Rules

**Breakpoints:**

- Mobile: < 768px
- Tablet: 768px a 1023px
- Desktop: >= 1024px

**Mobile:**

- Todos os splits asimétricos colapsam para coluna única
- Hero: headline completa primeiro, fotos inline mantidas (nunca remover, é a assinatura), eixos decorativos escondidos
- Seção "Resultados Plotados": gráfico X/Y mantido em escala reduzida, labels em 0.7rem
- Seção "Redes": lista vertical, métrica desce para linha 2 dentro da mesma row
- Stack diagrama: vira lista vertical numerada
- Strip de vídeos: scroll horizontal touch-native com snap
- Touch targets mínimos 44x44px
- Spacing vertical reduz proporcional via clamp já especificado
- Zero horizontal overflow tolerado

**Tablet:** mantém estrutura desktop mas reduz max-width para 92vw.

## 10. Voice & Copy Guidelines

**Tom:** clínico, confiante, mensurável. Nunca eufórico, nunca hype.

**Vocabulário ativo:** "rastrear", "plotar", "atribuir", "qualificar", "escalar", "operar", "estruturar", "auditar".

**Banido no copy:**

- "Elevate", "Unleash", "Seamless", "Next-gen", "Game-changer", "Revolucionar"
- "Soluções inovadoras de marketing", "Resultados que transformam"
- "Equipe apaixonada", "Resultados extraordinários"
- "Decolar", "Alavancar", "Acelerar seu negócio"
- Travessões em qualquer texto. Usar vírgula, dois pontos, ponto, parênteses, "e", "ou".
- Emojis
- Exclamações em copy de body
- Números fake redondos como "99%" ou "10x"

**Permitido e encorajado:**

- Números granulares reais ("2.847 leads em março", "4.7x ROAS médio em Q1/2026")
- Termos do métier ("CAPI", "atribuição multi-touch", "LGPD", "MCP", "enhanced conversions")
- Nomes próprios de redes clientes
- Frases curtas de autoridade ("Não rodamos campanhas no escuro.")

## 11. Anti-Patterns (proibido absoluto)

Lista exaustiva do que NUNCA aparece em nenhuma tela gerada para Veromidia.

- Inter, Roboto, Arial, system-ui em qualquer contexto
- Times New Roman, Georgia, Garamond, Palatino
- Pure black `#000000`, pure white `#FFFFFF`
- Gradiente roxo-rosa, gradiente neon, gradiente em texto
- Outer glow, neon shadow, drop shadow exagerado
- Glassmorphism decorativo sem propósito
- Custom mouse cursors
- Emojis em qualquer lugar
- Travessões em qualquer texto. Em vez disso usar vírgula, dois pontos, ponto, parênteses.
- Hero centralizado
- Grid de 3 cards iguais para serviços ou features
- Nested cards
- Hero metric template (número grande, label pequena, suporte)
- Generic stock photo de médico sorrindo, equipe em mesa de reunião, handshake, pessoa apontando para gráfico
- Logos clientes em grid uniforme grayscale com hover colorido
- Bouncing chevron, "scroll to explore", scroll arrow animado
- Modal como primeiro pensamento
- Spinner circular genérico
- Nomes placeholder genéricos: John Doe, Acme, Nexus, Lorem
- Números fake redondos: 99.99%, 50%, 10x
- Clichês de copy: Elevate, Unleash, Seamless, Next-gen
- Healthtech branco-teal com cruz médica, ícone de coração ou estetoscópio
- Roxo SaaS, azul SaaS corporativo
- Ícones line de Heroicons / Lucide usados decorativamente. Permitido apenas em UI funcional, nunca decorativo.
- Imagens unsplash quebradas. Usar picsum.photos ou SVG real.
- Backgrounds com mesh gradient colorido
- Italic decorativo
- Botões com border-radius full (pílula) em CTAs sérias
- Cards com border-left ou border-right colorido como acento
- Ilustração 3D estilo Spline genérica

## 12. Brand Reference Anchors

Referências de gosto que ancoram a estética. Stitch deve mirar nesta família visual:

- Apartamento Magazine (layout editorial, asymmetric splits, foto inline)
- Aesop site (restrição cromática, tipografia respirada, padding generoso)
- Linear changelog (mono font para metadata, hierarquia silenciosa)
- The Browser Company write-ups (tom técnico confiante)
- Are.na profiles (grids irregulares, conteúdo como arquivo)
- Stripe Press books (Fraunces uso editorial, capitulares em acento)

NÃO referenciar: Nubank, iFood marketing, agências de marketing tradicionais, healthtech corporativa B2B, qualquer template Themeforest.

## 13. Implementation Notes

**Stack alvo recomendada:**

- Next.js 16 App Router em Vercel
- Tailwind CSS com tokens customizados refletindo a paleta acima
- Fontes via `next/font/google` (Fraunces) e Geist via `geist` package npm oficial
- Motion via Framer Motion para spring physics e stagger reveals
- SVG inline para eixos X/Y (controle total, sem bibliotecas de chart)
- Imagens via `next/image` com placeholder blur

**Performance:**

- `will-change` apenas durante animação ativa, removido depois
- Imagens inline tipográficas do hero com `priority`
- Vídeos do strip de mídia em formato AV1 ou H.265 com `preload="metadata"` apenas
- Path drawing dos eixos via `stroke-dasharray` + `stroke-dashoffset`, GPU-accelerated

**Acessibilidade:**

- Contraste AA mínimo, AAA preferido nos blocos editoriais
- Eixos X/Y com `aria-label` descrevendo o gráfico em texto
- Foto inline tipográfica com alt text que faz a frase fazer sentido sem ela (a palavra "estética" continua legível se a imagem antes não carregar)
- `prefers-reduced-motion` respeitado: animações de eixo viram fade simples, stagger vira instantâneo
- Skip link no topo
- Foco visível com outline 2px Vero Crimson em qualquer elemento interativo

---

**Última nota:** este documento existe para forçar diferenciação. Se em algum momento uma tela gerada parecer "agência genérica de marketing", "healthtech corporativa" ou "SaaS dashboard escuro", o documento foi ignorado. Cada decisão visual deve poder ser traçada de volta a uma seção daqui.
