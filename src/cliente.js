// Lo único que corre en el navegador: menú, apariciones, parallax y luz del hero. Sin librerías.
const $ = (s) => document.querySelector(s)
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches

// Menú y encabezado
const header = $('.header'), boton = $('.menu-btn')
const abrir = (si) => {
  header.classList.toggle('header--abierto', si)
  boton.setAttribute('aria-expanded', si)
  boton.setAttribute('aria-label', si ? 'Cerrar menú' : 'Abrir menú')
  document.documentElement.style.overflow = si ? 'hidden' : ''
}
boton.addEventListener('click', () => abrir(!header.classList.contains('header--abierto')))
$('.nav').addEventListener('click', (e) => e.target.closest('a') && abrir(false))
addEventListener('keydown', (e) => e.key === 'Escape' && abrir(false))
matchMedia('(min-width: 861px)').addEventListener('change', () => abrir(false))

// Apariciones al bajar
const vista = new IntersectionObserver((es) => es.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add('vista'); vista.unobserve(e.target) }
}), { rootMargin: '0px 0px -10% 0px' })
document.querySelectorAll('main .titulo, .sube, .filete, .foto').forEach((e) => vista.observe(e))

// En el celular la carta empieza cerrada, para que la página sea más corta
if (innerWidth <= 860) document.querySelectorAll('.carta details').forEach((d) => { d.open = false })

// Los enlaces a un servicio abren su fila en la carta
const desplegar = (id) => { const d = id && document.getElementById(id); if (d?.tagName === 'DETAILS') { d.open = true; return d } }
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]'), d = a && desplegar(a.hash.slice(1))
  if (d) { e.preventDefault(); d.scrollIntoView({ behavior: quieto ? 'auto' : 'smooth' }) }
})
if (desplegar(location.hash.slice(1))) document.getElementById(location.hash.slice(1)).scrollIntoView()

// Encabezado sólido y parallax del hero
const hero = $('.hero'), fondo = $('.hero__fondo'), contenido = $('.hero__contenido'), pie = $('.hero__pie')
const presentacion = $('.presentacion')
let pendiente = false
const mover = () => {
  pendiente = false
  const y = Math.max(0, scrollY), p = Math.min(1, y / hero.offsetHeight)
  header.classList.toggle('header--solido', y > hero.offsetHeight - 80)
  if (quieto) return
  // Las ramas empiezan al asomar la sección y terminan cuando queda centrada
  const c = presentacion.getBoundingClientRect(), centro = c.top + c.height / 2
  const dibujo = (innerHeight * 0.88 + c.height / 2 - centro) / (innerHeight * 0.4 + c.height / 2)
  presentacion.style.setProperty('--p', Math.min(1, Math.max(0, dibujo)).toFixed(3))
  fondo.style.transform = `translateY(${p * 22}%)`
  const q = Math.min(1, p / 0.75)
  contenido.style.transform = `translateY(${q * -38}%)`
  contenido.style.opacity = 1 - q
  pie.style.opacity = 1 - Math.min(1, p / 0.3)
}
addEventListener('scroll', () => { if (!pendiente) { pendiente = true; requestAnimationFrame(mover) } }, { passive: true })
addEventListener('resize', mover)
mover()

// Galería: flechas
const tira = $('.tira'), flechas = document.querySelectorAll('[data-mover]')
const estado = () => { flechas[0].disabled = tira.scrollLeft < 8; flechas[1].disabled = tira.scrollLeft > tira.scrollWidth - tira.clientWidth - 8 }
flechas.forEach((f) => f.addEventListener('click', () => tira.scrollBy({ left: f.dataset.mover * tira.clientWidth * 0.6, behavior: quieto ? 'auto' : 'smooth' })))
tira.addEventListener('scroll', estado, { passive: true })
addEventListener('resize', estado); addEventListener('load', estado)
estado()

// Partículas de luz del hero (WebGL)
function luz(caja) {
  const canvas = document.createElement('canvas')
  const gl = canvas.getContext('webgl', { alpha: true, antialias: false, powerPreference: 'low-power' })
  if (!gl) return
  const compilar = (tipo, texto) => { const s = gl.createShader(tipo); gl.shaderSource(s, texto); gl.compileShader(s); return s }
  const prog = gl.createProgram()
  gl.attachShader(prog, compilar(gl.VERTEX_SHADER, `
    attribute vec3 pos; attribute float semilla; attribute float tam;
    uniform float t; uniform float pr; uniform float aspecto; uniform float sube; uniform vec2 camara;
    varying float brillo;
    void main() {
      vec3 p = pos; float k = t * .12 + semilla;
      p.x += sin(k * .9) * .6;
      p.y += mod(k * .35 + pos.y + 8., 16.) - 8. - pos.y + sube;
      p.z += cos(k * .7) * .4;
      vec3 c = vec3(camara, 12.), z = normalize(c), x = normalize(cross(vec3(0., 1., 0.), z)), y = cross(z, x), d = p - c;
      vec3 v = vec3(dot(d, x), dot(d, y), dot(d, z));
      gl_Position = vec4(v.x * 1.921 / aspecto, v.y * 1.921, 0., -v.z);
      gl_PointSize = tam * 64. * pr / -v.z;
      brillo = .45 + .55 * sin(t * .9 + semilla * 3.);
    }`))
  gl.attachShader(prog, compilar(gl.FRAGMENT_SHADER, `
    precision mediump float; varying float brillo;
    void main() {
      float a = smoothstep(.5, 0., length(gl_PointCoord - .5));
      gl_FragColor = vec4(1., .76, .60, a * a * .7 * brillo);
    }`))
  gl.linkProgram(prog)
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return
  gl.useProgram(prog)
  const n = innerWidth < 700 ? 110 : 240, datos = new Float32Array(n * 5)
  for (let i = 0; i < n; i++) datos.set([
    (Math.random() - .35) * 26, (Math.random() - .5) * 15, (Math.random() - .5) * 10, Math.random() * 100,
    Math.random() < .15 ? 2.2 + Math.random() * 2.4 : .5 + Math.random() * 1.4], i * 5)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, datos, gl.STATIC_DRAW)
  ;[['pos', 3, 0], ['semilla', 1, 12], ['tam', 1, 16]].forEach(([nombre, largo, desde]) => {
    const l = gl.getAttribLocation(prog, nombre)
    gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, largo, gl.FLOAT, false, 20, desde)
  })
  gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE, gl.ONE, gl.ONE)
  const u = (x) => gl.getUniformLocation(prog, x), uT = u('t'), uA = u('aspecto'), uS = u('sube'), uC = u('camara'), pr = Math.min(devicePixelRatio || 1, 1.75)
  gl.uniform1f(u('pr'), pr)
  caja.appendChild(canvas)
  new ResizeObserver(() => {
    canvas.width = caja.clientWidth * pr; canvas.height = caja.clientHeight * pr
    gl.viewport(0, 0, canvas.width, canvas.height); gl.uniform1f(uA, canvas.width / canvas.height)
  }).observe(caja)
  let mx = 0, my = 0, cx = 0, cy = 0, id = 0
  addEventListener('pointermove', (e) => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5 }, { passive: true })
  const cuadro = (ms) => {
    id = requestAnimationFrame(cuadro)
    cx += (mx * 1.6 - cx) * .035; cy += (-my - cy) * .035
    gl.uniform1f(uT, ms / 1000); gl.uniform1f(uS, scrollY * .006); gl.uniform2f(uC, cx, cy)
    gl.drawArrays(gl.POINTS, 0, n)
  }
  new IntersectionObserver(([e]) => { cancelAnimationFrame(id); if (e.isIntersecting) id = requestAnimationFrame(cuadro) }).observe(caja)
}
if (!quieto) luz($('.hero__luz'))
