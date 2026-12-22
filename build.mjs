// npm run build     → dist/          (sitio para publicar)
// npm run dev       → http://localhost:4321
// npm run preview   → dist-preview/  (un solo archivo, con todo incrustado)
import { build } from 'esbuild'
import fs from 'node:fs'
import path from 'node:path'
import http from 'node:http'

const incrustar = process.argv.includes('--incrustar'), servir = process.argv.includes('--servir')
const salida = incrustar ? 'dist-preview' : 'dist'
// En Vercel la dirección se toma sola. Con dominio propio: variable SITE_URL=https://...
const dominio = process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) || ''
const url = dominio.replace(/\/$/, '')

const mini = async (entrada, op) => (await build({ entryPoints: [entrada], write: false, minify: true, bundle: true, logLevel: 'error', ...op })).outputFiles[0].text

async function generar() {
  fs.rmSync(salida, { recursive: true, force: true }); fs.mkdirSync(salida)
  fs.mkdirSync('.cache', { recursive: true })
  await build({ entryPoints: ['src/render.jsx'], bundle: true, platform: 'node', format: 'esm', packages: 'external', jsx: 'automatic', outfile: '.cache/render.mjs', logLevel: 'error' })
  const { cuerpo, cabeza } = (await import(path.resolve('.cache/render.mjs') + '?v=' + Date.now())).render(url)
  const css = await mini('src/estilos.css', { external: ['fonts/*'] })
  const js = await mini('src/cliente.js', { format: 'iife' })
  let html = `<!doctype html>\n<html lang="es-AR">\n<head>\n${cabeza}\n<style>${css}</style>\n<script>document.documentElement.classList.add('js')</script>\n</head>\n<body>\n${cuerpo}\n<script>${js}</script>\n</body>\n</html>\n`
  if (incrustar) {
    html = html.replace(/<iframe[^>]*><\/iframe>/, '<p style="padding:40px">El mapa de Google se ve en la web publicada.</p>')
    const tipos = { webp: 'image/webp', png: 'image/png', svg: 'image/svg+xml', woff2: 'font/woff2' }
    html = html.replace(/<link rel="preload"[^>]*>/gi, '').replace(/ srcSet="[^"]*"/gi, '').replace(/(?<=["(])(?:img|fonts)\/[\w.-]+/g, (f) => `data:${tipos[f.split('.').pop()]};base64,${fs.readFileSync('public/' + f, 'base64')}`)
  } else {
    fs.cpSync('public', salida, { recursive: true })
    fs.writeFileSync(`${salida}/robots.txt`, `User-agent: *\nAllow: /\n${url ? `Sitemap: ${url}/sitemap.xml\n` : ''}`)
    if (url) fs.writeFileSync(`${salida}/sitemap.xml`, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${url}/</loc></url></urlset>\n`)
  }
  fs.writeFileSync(`${salida}/index.html`, html)
  console.log(salida, Math.round(html.length / 1024) + ' KB')
}

await generar()
if (servir) {
  let t; for (const d of ['src', 'public']) fs.watch(d, { recursive: true }, () => { clearTimeout(t); t = setTimeout(() => generar().catch((e) => console.error(e.message)), 100) })
  const tipos = { html: 'text/html; charset=utf-8', webp: 'image/webp', png: 'image/png', svg: 'image/svg+xml', woff2: 'font/woff2' }
  http.createServer((q, r) => {
    const f = path.join('dist', path.normalize(decodeURIComponent(q.url.split('?')[0])).replace(/\/$/, '/index.html'))
    if (!f.startsWith('dist' + path.sep) || !fs.existsSync(f)) return r.writeHead(404).end()
    r.writeHead(200, { 'content-type': tipos[f.split('.').pop()] || 'application/octet-stream' }).end(fs.readFileSync(f))
  }).listen(4321, '127.0.0.1', () => console.log('http://localhost:4321'))
}
