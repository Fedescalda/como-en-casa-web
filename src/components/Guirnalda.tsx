const COLORES = ['var(--color-mostaza)', 'var(--color-navidad)', '#9fb34a', 'var(--color-caramelo)', 'var(--color-tiza)']

/**
 * Guirnalda de luces para las fiestas. Cada tramo es un cable que cuelga con dos focos;
 * motion.ts los prende y los hace titilar unos segundos al aparecer.
 */
export function Guirnalda({ cable = 'var(--color-crema)' }: { cable?: string }) {
  return (
    <div data-guirnalda aria-hidden="true" className="pointer-events-none flex h-8 overflow-hidden">
      {Array.from({ length: 30 }, (_, i) => (
        <svg key={i} viewBox="0 0 80 32" className="h-8 w-20 shrink-0 overflow-visible">
          <path d="M0 3 Q40 22 80 3" fill="none" stroke={cable} strokeOpacity="0.45" strokeWidth="1.2" />
          {[20, 60].map((x, j) => {
            const color = COLORES[(i * 2 + j) % COLORES.length]
            return (
              <g key={x} transform={`translate(${x} 10)`}>
                <rect x="-2" y="0" width="4" height="4" rx="1" fill={cable} fillOpacity="0.6" />
                <ellipse data-foco cx="0" cy="9" rx="3.6" ry="5.4" fill={color} style={{ filter: `drop-shadow(0 0 4px ${color})` }} />
              </g>
            )
          })}
        </svg>
      ))}
    </div>
  )
}
