// Rama de línea fina que se dibuja con el scroll: cada trazo tiene su turno (--i, de 0 a 1).
const punto = (p, t) => { const u = 1 - t; return [0, 1].map((k) => u * u * u * p[0][k] + 3 * u * u * t * p[1][k] + 3 * u * t * t * p[2][k] + t * t * t * p[3][k]) }
const r = (n) => Math.round(n * 10) / 10

export function Rama({ clase, tallo, hojas, largo, ancho, apertura }) {
  const trazo = (d, i, extra) => <path key={d + i + (extra || '')} d={d} pathLength="1" style={{ '--i': Math.round(i * 1000) / 1000 }} transform={extra} />
  const [a, b, c, d] = tallo
  return (
    <svg className={`rama ${clase}`} viewBox="0 0 400 600" aria-hidden="true">
      <path className="rama__tallo" pathLength="1" d={`M${a}C${b} ${c} ${d}`} />
      {Array.from({ length: hojas }, (_, n) => {
        const t = 0.14 + (0.86 * n) / (hojas - 1), punta = n === hojas - 1
        const [x, y] = punto(tallo, t), [x2, y2] = punto(tallo, Math.max(0, t - 0.02))
        const lado = n % 2 ? 1 : -1, azar = Math.sin(n * 12.9 + largo)
        const giro = (Math.atan2(y - y2, x - x2) * 180) / Math.PI + (punta ? 0 : lado * (apertura + azar * 7))
        const l = largo * (1 - 0.45 * t) * (1 + azar * 0.08), w = ancho * (1 - 0.4 * t)
        const pos = `translate(${r(x)} ${r(y)}) rotate(${r(giro)})`
        return [
          trazo(`M0 0C${r(l * 0.22)} ${r(-w)} ${r(l * 0.68)} ${r(-w * 0.95)} ${r(l)} 0C${r(l * 0.7)} ${r(w * 0.8)} ${r(l * 0.26)} ${r(w * 0.9)} 0 0`, t * 0.7, pos),
          trazo(`M0 0Q${r(l * 0.4)} ${r(-w * 0.12)} ${r(l * 0.76)} 0`, t * 0.7 + 0.08, pos),
        ]
      })}
    </svg>
  )
}
