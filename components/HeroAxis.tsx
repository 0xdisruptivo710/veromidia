'use client'

import { motion } from 'motion/react'

type Point = {
  id: string
  nome: string
  x: number
  y: number
  destacado: boolean
}

const POINTS: Point[] = [
  { id: 'doutor-clinic', nome: 'Doutor Clinic', x: 0.86, y: 0.84, destacado: true },
  { id: 'face-doctor', nome: 'Face Doctor', x: 0.74, y: 0.72, destacado: true },
  { id: 'smile-skin', nome: 'Smile Skin', x: 0.58, y: 0.58, destacado: true },
  { id: 'doutor-colageno', nome: 'Doutor Colágeno', x: 0.46, y: 0.5, destacado: true },
  { id: 'ind-1', nome: '', x: 0.34, y: 0.42, destacado: false },
  { id: 'ind-2', nome: '', x: 0.24, y: 0.36, destacado: false },
  { id: 'ind-3', nome: '', x: 0.16, y: 0.28, destacado: false },
]

const W = 480
const H = 460
const PAD = { top: 24, right: 130, bottom: 56, left: 44 }
const PLOT_W = W - PAD.left - PAD.right
const PLOT_H = H - PAD.top - PAD.bottom

const sx = (v: number) => PAD.left + v * PLOT_W
const sy = (v: number) => PAD.top + (1 - v) * PLOT_H

const ease = [0.16, 1, 0.3, 1] as const

const X_TICKS = [
  { v: 0.25, label: '0.9k' },
  { v: 0.5, label: '1.8k' },
  { v: 0.75, label: '2.6k' },
  { v: 1, label: '3.5k' },
]

const Y_TICKS = [
  { v: 0.25, label: '1.5x' },
  { v: 0.5, label: '3x' },
  { v: 0.75, label: '4.5x' },
  { v: 1, label: '6x' },
]

export function HeroAxis() {
  return (
    <figure className="relative">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="h-auto w-full"
        role="img"
        aria-label="Quatro redes clientes da Veromidia (Doutor Clinic, Face Doctor, Smile Skin, Doutor Colágeno) plotadas em eixos de volume mensal de leads e ROAS médio, junto a três clínicas independentes anônimas."
      >
        {/* Y axis */}
        <motion.line
          x1={PAD.left}
          y1={PAD.top}
          x2={PAD.left}
          y2={H - PAD.bottom}
          stroke="rgba(26,23,20,0.18)"
          strokeWidth={1}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.8, ease, delay: 0.7 }}
        />
        {/* X axis */}
        <motion.line
          x1={PAD.left}
          y1={H - PAD.bottom}
          x2={W - PAD.right}
          y2={H - PAD.bottom}
          stroke="rgba(26,23,20,0.18)"
          strokeWidth={1}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.8, ease, delay: 0.9 }}
        />

        {/* Y ticks + labels */}
        {Y_TICKS.map((tick, i) => (
          <motion.g
            key={`yt-${tick.v}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: 1.3 + i * 0.05 }}
          >
            <line
              x1={PAD.left - 5}
              y1={sy(tick.v)}
              x2={PAD.left}
              y2={sy(tick.v)}
              stroke="rgba(26,23,20,0.18)"
              strokeWidth={1}
            />
            <text
              x={PAD.left - 11}
              y={sy(tick.v) + 3.5}
              textAnchor="end"
              fontSize="10"
              letterSpacing="0.06em"
              className="fill-stone font-mono uppercase"
            >
              {tick.label}
            </text>
          </motion.g>
        ))}

        {/* X ticks + labels */}
        {X_TICKS.map((tick, i) => (
          <motion.g
            key={`xt-${tick.v}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: 1.3 + i * 0.05 }}
          >
            <line
              x1={sx(tick.v)}
              y1={H - PAD.bottom}
              x2={sx(tick.v)}
              y2={H - PAD.bottom + 5}
              stroke="rgba(26,23,20,0.18)"
              strokeWidth={1}
            />
            <text
              x={sx(tick.v)}
              y={H - PAD.bottom + 18}
              textAnchor="middle"
              fontSize="10"
              letterSpacing="0.06em"
              className="fill-stone font-mono uppercase"
            >
              {tick.label}
            </text>
          </motion.g>
        ))}

        {/* Axis labels */}
        <text
          x={PAD.left}
          y={H - 8}
          fontSize="9.5"
          letterSpacing="0.18em"
          className="fill-stone font-mono uppercase"
        >
          Leads / mês
        </text>
        <text
          transform={`rotate(-90 18 ${PAD.top + PLOT_H / 2})`}
          x={18}
          y={PAD.top + PLOT_H / 2}
          textAnchor="middle"
          fontSize="9.5"
          letterSpacing="0.18em"
          className="fill-stone font-mono uppercase"
        >
          ROAS médio
        </text>

        {/* Points */}
        {POINTS.map((p, i) => {
          const cx = sx(p.x)
          const cy = sy(p.y)
          return (
            <g key={p.id}>
              {p.destacado && (
                <motion.circle
                  cx={cx}
                  cy={cy}
                  r={5}
                  fill="none"
                  stroke="#B8312A"
                  strokeWidth={1}
                  initial={{ opacity: 0, scale: 1 }}
                  animate={{ opacity: [0, 0.45, 0], scale: [1, 2.6, 2.6] }}
                  transition={{
                    duration: 3.2,
                    repeat: Infinity,
                    ease: 'easeOut',
                    delay: 2 + i * 0.4,
                  }}
                  style={{ transformOrigin: `${cx}px ${cy}px`, transformBox: 'fill-box' }}
                />
              )}
              <motion.circle
                cx={cx}
                cy={cy}
                r={p.destacado ? 5 : 3.5}
                className={p.destacado ? 'fill-crimson' : 'fill-ink'}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  duration: 0.5,
                  delay: 1.6 + i * 0.07,
                  ease,
                }}
                style={{ transformOrigin: `${cx}px ${cy}px`, transformBox: 'fill-box' }}
              />
              {p.destacado && (
                <motion.g
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4, delay: 1.9 + i * 0.07 }}
                >
                  <line
                    x1={cx + 8}
                    y1={cy}
                    x2={cx + 22}
                    y2={cy}
                    stroke="rgba(26,23,20,0.22)"
                    strokeWidth={1}
                  />
                  <text
                    x={cx + 26}
                    y={cy + 3}
                    fontSize="10"
                    letterSpacing="0.08em"
                    className="fill-ink font-mono uppercase"
                  >
                    {p.nome}
                  </text>
                </motion.g>
              )}
            </g>
          )
        })}

        {/* Origin marker (X=0, Y=0) in Vero Crimson */}
        <motion.circle
          cx={PAD.left}
          cy={H - PAD.bottom}
          r={2.5}
          className="fill-crimson"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 1.5 }}
        />
      </svg>

      <motion.figcaption
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, ease, delay: 2.2 }}
        className="mt-5 flex items-baseline justify-between gap-4 border-t border-whisper pt-4"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-stone">
          Fonte / Veromidia Q1 2026
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-stone">
          Amostra / 7 contas ativas
        </span>
      </motion.figcaption>
    </figure>
  )
}
