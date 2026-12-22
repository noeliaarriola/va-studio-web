import React from 'react'
import { Rama } from './Rama.jsx'
import { site, menu, hero, presentacion, servicios, carta, nosotras, formacion, galeria, resenas, visitanos } from './site.js'

const img = (f) => `img/${f}`
const ext = (h) => (h.startsWith('#') ? {} : { target: '_blank', rel: 'noopener' })

const Flecha = () => (
  <svg className="flecha" width="18" height="12" viewBox="0 0 18 12" aria-hidden="true">
    <path d="M1 6h15.5M11.5 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)
const IconoWa = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
    <path fill="currentColor" d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91A9.85 9.85 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.23 8.23 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24a8.2 8.2 0 0 1 8.24 8.25c0 4.54-3.7 8.23-8.24 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.13-.17.24-.64.8-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.15.16-.25.25-.42.08-.17.04-.31-.02-.43-.06-.13-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.42h-.48a.92.92 0 0 0-.66.31c-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.17-.48-.29Z" />
  </svg>
)
const Boton = ({ href, children, oscuro }) => (
  <a className={`pill ${oscuro ? 'pill--oscura' : 'pill--clara'}`} href={href} {...ext(href)}>
    <IconoWa />
    <span>{children}</span>
    <Flecha />
  </a>
)
const Lineas = ({ de }) => de.map((l) => <span className="linea" key={l}><span>{l} </span></span>)

function Header() {
  return (
    <header className="header">
      <div className="header__inner">
        <a className="marca" href="#inicio" aria-label="VA Studio, volver al inicio">
          <img className="marca__claro" src={img('loto-claro.png')} alt="" width="44" height="41" />
          <img className="marca__marsala" src={img('loto-marsala.png')} alt="" width="44" height="41" />
          <span>VA Studio</span>
        </a>
        <nav id="menu" className="nav" aria-label="Secciones">
          {menu.map(([id, t]) => <a key={id} href={`#${id}`}>{t}</a>)}
        </nav>
        <a className="header__cta" href={hero.enlace} {...ext(hero.enlace)}>Reservar</a>
        <button className="menu-btn" type="button" aria-expanded="false" aria-controls="menu" aria-label="Abrir menú"><span /><span /></button>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="hero__fondo">
        <img src={img('hero.webp')} srcSet={`${img('hero-960.webp')} 960w, ${img('hero.webp')} 1440w`} sizes="100vw" alt="" width="1440" height="900" fetchPriority="high" />
      </div>
      <div className="hero__luz" aria-hidden="true" />
      <div className="hero__contenido contenedor">
        <h1 className="hero__titulo"><Lineas de={hero.lineas} /></h1>
        <p className="hero__bajada">{hero.bajada}</p>
        <div className="hero__acciones"><Boton href={hero.enlace}>{hero.boton}</Boton></div>
      </div>
      <div className="hero__pie contenedor">
        <a href="#presentacion" className="hero__scroll">
          <span>Deslizá para descubrir</span>
          <span className="hero__scroll-linea" aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}

function Presentacion() {
  return (
    <section id="presentacion" className="presentacion">
      <Rama clase="rama--izq" tallo={[[70, 600], [40, 420], [230, 300], [190, 60]]} hojas={13} largo={104} ancho={17} apertura={44} />
      <Rama clase="rama--der" tallo={[[330, 0], [370, 170], [180, 290], [225, 520]]} hojas={12} largo={74} ancho={31} apertura={58} />
      <div className="contenedor">
        <h2 className="titulo sube">{presentacion.titulo}</h2>
        <p className="bajada sube">{presentacion.texto}</p>
      </div>
    </section>
  )
}

function Servicios() {
  return (
    <section id="servicios" className="servicios">
      <h2 className="titulo contenedor sube">{servicios.titulo}</h2>
      <div className="paneles">
        {servicios.lineas.map((s) => (
          <a className="panel" key={s.nombre} href={s.enlace} {...ext(s.enlace)}>
            <img src={img(s.foto)} alt={s.alt} width="1300" height="866" loading="lazy" />
            <div className="panel__texto">
              <h3>{s.nombre}</h3>
              <p>{s.texto}</p>
              <span className="panel__accion">{s.accion}<Flecha /></span>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}

function Carta() {
  return (
    <section className="carta contenedor" aria-label="Todos los servicios">
      {carta.map((g, i) => (
        <details key={g.id} id={g.id} name="carta" open={i === 0}>
          <summary><h3>{g.nombre}</h3><span className="mas" aria-hidden="true" /></summary>
          <div className="carta__cuerpo">
            <div>
              <p className="carta__bajada">{g.bajada}</p>
              <Boton href={g.enlace} oscuro>{g.boton}</Boton>
            </div>
            <dl>{g.items.map(([n, d]) => <div key={n}><dt>{n}</dt><dd>{d}</dd></div>)}</dl>
          </div>
        </details>
      ))}
    </section>
  )
}

const Estrellas = () => (
  <span className="estrellas" role="img" aria-label="5 de 5 estrellas">
    {[0, 1, 2, 3, 4].map((i) => (
      <svg key={i} width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.2l3 6.3 6.8.9-5 4.8 1.3 6.8L12 17.7 5.9 21l1.3-6.8-5-4.8 6.8-.9z" /></svg>
    ))}
  </span>
)

function Resenas() {
  return (
    <section className="resenas contenedor">
      <div className="resenas__cabeza sube">
        <h2 className="titulo-chico">{resenas.titulo}</h2>
        <a className="enlace" href={resenas.enlace} target="_blank" rel="noopener">{resenas.dato}<Flecha /></a>
      </div>
      <ul className="sube">
        {resenas.lista.map((o) => (
          <li key={o.nombre}>
            <Estrellas />
            <blockquote>«{o.texto}»</blockquote>
            <div className="persona">
              {o.foto
                ? <img src={img(o.foto)} alt="" width="112" height="112" loading="lazy" />
                : <span className="persona__inicial" aria-hidden="true">{o.nombre[0]}</span>}
              <p><strong>{o.nombre}</strong>{o.servicio}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Galeria() {
  return (
    <section className="galeria" aria-label={galeria.titulo}>
      <div className="contenedor galeria__cabeza sube">
        <h2 className="titulo-chico">{galeria.titulo}</h2>
        <div className="galeria__botones">
          <button type="button" data-mover="-1" aria-label="Fotos anteriores"><Flecha /></button>
          <button type="button" data-mover="1" aria-label="Más fotos"><Flecha /></button>
        </div>
      </div>
      <div className="tira" tabIndex="0" role="region" aria-label="Fotos del espacio">
        {galeria.fotos.map((f) => <img key={f.foto} src={img(f.foto)} alt={f.alt} width={f.w} height={f.h} loading="lazy" />)}
      </div>
    </section>
  )
}

function Nosotras() {
  return (
    <section id="nosotras" className="nosotras contenedor">
      <div className="nosotras__cabeza">
        <h2 className="titulo sube">{nosotras.titulo}</h2>
        <p className="bajada sube">{nosotras.bajada}</p>
      </div>
      <ul className="equipo">
        {nosotras.equipo.map((p) => (
          <li key={p.nombre}>
            <div className="foto"><img src={img(p.foto)} alt={`${p.nombre}, de VA Studio`} width="840" height="1120" loading="lazy" /></div>
            <h3>{p.nombre}</h3>
            <p className="equipo__rol">{p.rol}</p>
            <p>{p.texto}</p>
            <blockquote>«{p.cita}»</blockquote>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Formacion() {
  return (
    <section id="formacion" className="formacion">
      <img className="ramas" src={img('ramas.svg')} alt="" loading="lazy" />
      <div className="foto formacion__foto"><img src={img(formacion.foto)} alt={formacion.alt} width="941" height="1672" loading="lazy" /></div>
      <div className="formacion__texto">
        <h2 className="titulo"><Lineas de={formacion.titulo} /></h2>
        <span className="filete" />
        <p className="bajada sube">{formacion.texto}</p>
        <dl className="cursos sube">{formacion.cursos.map(([n, d]) => <div key={n}><dt>{n}</dt><dd>{d}</dd></div>)}</dl>
        <div className="sube"><Boton href={formacion.enlace}>{formacion.boton}</Boton></div>
      </div>
    </section>
  )
}

function Visitanos() {
  return (
    <section id="visitanos" className="visitanos">
      <div className="visitanos__texto">
        <h2 className="titulo"><Lineas de={visitanos.titulo} /></h2>
        <span className="filete" />
        <address className="sube">
          <p>{site.direccion}</p>
          <p>{site.horario}</p>
          <p>{site.telefono}</p>
          <a className="enlace" href={site.mapa} target="_blank" rel="noopener">Cómo llegar<Flecha /></a>
        </address>
        <div className="sube"><Boton href={visitanos.enlace} oscuro>{visitanos.boton}</Boton></div>
      </div>
      <div className="mapa"><iframe src={visitanos.mapa} title="VA Studio en Google Maps" loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade" /></div>
    </section>
  )
}

function Pie() {
  return (
    <footer className="pie">
      <div className="contenedor pie__inner">
        <img src={img('loto-claro.png')} alt="" width="52" height="49" loading="lazy" />
        <p>© 2026 VA Studio</p>
        <a href={site.instagram} target="_blank" rel="noopener">Instagram</a>
        <a href={hero.enlace} target="_blank" rel="noopener">WhatsApp {site.telefono}</a>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <a className="saltar" href="#servicios">Saltar al contenido</a>
      <Header />
      <main><Hero /><Presentacion /><Servicios /><Carta /><Nosotras /><Formacion /><Galeria /><Resenas /><Visitanos /></main>
      <Pie />
    </>
  )
}
