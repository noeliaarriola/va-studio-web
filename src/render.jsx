import { renderToStaticMarkup } from 'react-dom/server'
import App from './App.jsx'
import { site, carta } from './site.js'

export function render(url) {
  const datos = {
    '@context': 'https://schema.org', '@type': 'HealthAndBeautyBusiness', name: 'VA Studio', description: site.descripcion,
    ...(url && { '@id': `${url}/#negocio`, url: `${url}/`, image: `${url}/og-image.jpg`, logo: `${url}/icon-512.png` }),
    telephone: site.telefono, sameAs: [site.instagram], hasMap: site.mapa,
    address: { '@type': 'PostalAddress', streetAddress: 'Pedro Arocena 4756', addressLocality: 'Canning', addressRegion: 'Buenos Aires', postalCode: 'B1807BXP', addressCountry: 'AR' },
    openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '10:00', closes: '19:00' },
    makesOffer: carta.map((g) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: g.nombre, description: g.items.map(([n]) => n).join(', ') } })),
  }
  const Cabeza = () => (
    <>
      <meta charSet="utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <title>{site.titulo}</title>
      <meta name="claude:search" content="Sitio web de una sola página de VA Studio, estudio de masajes, estética y formación en Canning. Muestra servicios, equipo, cursos, dirección y horarios, y lleva a reservar por WhatsApp. Diseño blanco y marsala con fotos grandes." />
      <meta name="description" content={site.descripcion} />
      <meta name="theme-color" content="#955242" />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="es_AR" />
      <meta property="og:site_name" content="VA Studio" />
      <meta property="og:title" content={site.titulo} />
      <meta property="og:description" content={site.descripcion} />
      {url && <><link rel="canonical" href={`${url}/`} /><meta property="og:url" content={`${url}/`} /><meta property="og:image" content={`${url}/og-image.jpg`} /></>}
      <meta name="twitter:card" content="summary_large_image" />
      <link rel="icon" href="favicon.ico" sizes="any" />
      <link rel="apple-touch-icon" href="apple-touch-icon.png" />
      <link rel="manifest" href="site.webmanifest" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datos).replace(/</g, '\\u003c') }} />
    </>
  )
  return { cuerpo: renderToStaticMarkup(<App />), cabeza: renderToStaticMarkup(<Cabeza />) }
}
