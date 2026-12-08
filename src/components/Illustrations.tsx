import type { AreaId } from '../data/areas'
import type { ServiceIllustration } from '../data/services'

/**
 * Ilustraciones originales, abstractas y monocromáticas (SVG).
 * Usan `currentColor` para adaptarse a fondos claros u oscuros; el rojo se
 * reserva para un único punto de acento.
 */

const RED = '#E52B35'

export function AreaIllustration({ id, active }: { id: AreaId; active: boolean }) {
  const common = { viewBox: '0 0 240 180', fill: 'none', className: 'h-full w-full', 'aria-hidden': true } as const
  switch (id) {
    case 'fullstack':
      // Capas apiladas: interfaz → lógica → datos, unidas por un eje
      return (
        <svg {...common}>
          {[2, 1, 0].map((i) => (
            <g key={i} transform={`translate(0 ${i * 34})`}>
              <path d="M120 22 L196 52 L120 82 L44 52 Z" fill="currentColor" fillOpacity={i === 0 ? 0.92 : 0.08 + i * 0.05} stroke="currentColor" strokeOpacity="0.6" />
            </g>
          ))}
          <path d="M120 52 V154" stroke={active ? RED : 'currentColor'} strokeWidth="1.5" strokeDasharray="3 4" />
          <circle cx="120" cy="154" r="4" fill={active ? RED : 'currentColor'} />
          <path d="M28 52 h10 M202 52 h10 M28 120 h10 M202 120 h10" stroke="currentColor" strokeOpacity="0.4" />
          <text x="214" y="48" fontSize="7" fontFamily="monospace" fill="currentColor" fillOpacity="0.55">UI</text>
          <text x="214" y="116" fontSize="7" fontFamily="monospace" fill="currentColor" fillOpacity="0.55">DB</text>
        </svg>
      )
    case 'frontend':
      // Curva de easing con manejadores y un punto en movimiento
      return (
        <svg {...common}>
          <rect x="34" y="20" width="172" height="140" stroke="currentColor" strokeOpacity="0.25" />
          <path d="M34 160 C 104 160, 96 20, 206 20" stroke="currentColor" strokeWidth="6" strokeLinecap="square" />
          <path d="M34 160 L104 160 M206 20 L96 20" stroke="currentColor" strokeOpacity="0.45" strokeDasharray="2 3" />
          <rect x="100" y="156" width="8" height="8" fill="currentColor" />
          <rect x="92" y="16" width="8" height="8" fill="currentColor" />
          <circle cx="146" cy="44" r="7" fill={active ? RED : 'currentColor'} />
          <path d="M60 90 l14 0 M67 83 l0 14" stroke="currentColor" strokeOpacity="0.5" />
          <text x="38" y="14" fontSize="7" fontFamily="monospace" fill="currentColor" fillOpacity="0.55">cubic-bezier(.22,1,.36,1)</text>
        </svg>
      )
    case 'backend':
      // Cilindro de datos y grafo de nodos
      return (
        <svg {...common}>
          <ellipse cx="78" cy="48" rx="40" ry="12" fill="currentColor" />
          <path d="M38 48 V126 C38 134 56 140 78 140 C100 140 118 134 118 126 V48" stroke="currentColor" strokeWidth="1.5" />
          <path d="M38 74 C38 82 56 88 78 88 C100 88 118 82 118 74 M38 100 C38 108 56 114 78 114 C100 114 118 108 118 100" stroke="currentColor" strokeOpacity="0.5" />
          <path d="M118 70 L160 44 L204 70 L160 98 Z M160 44 V98 M118 120 L160 98 L204 120" stroke="currentColor" strokeOpacity="0.6" />
          {[
            [160, 44],
            [204, 70],
            [160, 98],
            [204, 120],
          ].map(([cx, cy], i) => (
            <rect key={i} x={cx - 4} y={cy - 4} width="8" height="8" fill="currentColor" />
          ))}
          <circle cx="118" cy="120" r="5" fill={active ? RED : 'currentColor'} />
        </svg>
      )
    case 'ux':
      // Retícula de layout con un módulo seleccionado y puntero
      return (
        <svg {...common}>
          {[0, 1, 2].map((r) =>
            [0, 1, 2, 3].map((c) => (
              <rect
                key={`${r}-${c}`}
                x={40 + c * 42}
                y={30 + r * 42}
                width="36"
                height="36"
                stroke="currentColor"
                strokeOpacity="0.35"
                fill={r === 1 && c === 1 ? 'currentColor' : 'none'}
              />
            )),
          )}
          <rect x="82" y="72" width="78" height="36" stroke="currentColor" strokeWidth="2" />
          <path d="M150 98 L150 136 L160 126 L168 144 L175 141 L167 123 L181 123 Z" fill="currentColor" stroke="currentColor" strokeLinejoin="round" />
          <circle cx="82" cy="72" r="4" fill={active ? RED : 'currentColor'} />
          <circle cx="160" cy="72" r="2.5" fill="currentColor" />
          <circle cx="82" cy="108" r="2.5" fill="currentColor" />
        </svg>
      )
  }
}

export function ServiceIcon({ id }: { id: ServiceIllustration }) {
  const common = {
    viewBox: '0 0 96 64',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    className: 'h-14 w-20',
    'aria-hidden': true,
  } as const
  switch (id) {
    case 'web':
      return (
        <svg {...common}>
          <rect x="8" y="8" width="80" height="48" />
          <path d="M8 18 H88" />
          <path d="M16 28 H48 M16 36 H40 M16 44 H32" strokeOpacity="0.6" />
          <rect x="56" y="26" width="24" height="22" fill="currentColor" fillOpacity="0.12" />
          <rect x="12" y="12" width="3" height="3" fill={RED} stroke="none" />
        </svg>
      )
    case 'saas':
      return (
        <svg {...common}>
          <rect x="8" y="8" width="18" height="48" />
          <rect x="32" y="8" width="56" height="20" />
          <rect x="32" y="34" width="26" height="22" />
          <rect x="62" y="34" width="26" height="22" fill="currentColor" fillOpacity="0.12" />
          <path d="M12 16 H22 M12 24 H22 M12 32 H22" strokeOpacity="0.6" />
          <path d="M38 22 L46 16 L54 20 L62 13 L82 18" />
        </svg>
      )
    case 'ux':
      return (
        <svg {...common}>
          <circle cx="24" cy="32" r="12" />
          <rect x="44" y="20" width="24" height="24" />
          <path d="M68 32 H86 M36 32 H44" strokeDasharray="2 3" />
          <path d="M80 26 L86 32 L80 38" />
          <circle cx="24" cy="32" r="3" fill={RED} stroke="none" />
        </svg>
      )
    case 'automation':
      return (
        <svg {...common}>
          <rect x="8" y="24" width="16" height="16" />
          <rect x="40" y="10" width="16" height="16" />
          <rect x="40" y="38" width="16" height="16" />
          <rect x="72" y="24" width="16" height="16" fill="currentColor" fillOpacity="0.12" />
          <path d="M24 32 H32 V18 H40 M32 32 V46 H40 M56 18 H64 V32 H72 M56 46 H64 V32" />
          <circle cx="32" cy="32" r="2.5" fill={RED} stroke="none" />
        </svg>
      )
    case 'api':
      return (
        <svg {...common}>
          <path d="M22 14 C14 14 16 30 8 32 C16 34 14 50 22 50" />
          <path d="M74 14 C82 14 80 30 88 32 C80 34 82 50 74 50" />
          <path d="M34 24 H62 M34 32 H56 M34 40 H62" strokeOpacity="0.7" />
          <rect x="58" y="29" width="6" height="6" fill={RED} stroke="none" />
        </svg>
      )
    case 'content':
      return (
        <svg {...common}>
          <rect x="8" y="12" width="56" height="40" />
          <path d="M30 24 L44 32 L30 40 Z" />
          <path d="M70 18 H88 M70 28 H88 M70 38 H82" strokeOpacity="0.6" />
          <path d="M8 46 H64" strokeOpacity="0.4" />
          <rect x="8" y="44" width="20" height="4" fill="currentColor" stroke="none" fillOpacity="0.6" />
        </svg>
      )
  }
}
