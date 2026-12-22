# VA Studio · Sitio web

Landing de una página en React. Se genera como HTML estático: el navegador no descarga React ni otras librerías.

- **Textos, enlaces y fecha del próximo curso:** `src/site.js`
- **Secciones:** `src/App.jsx` · **Estilos:** `src/estilos.css` · **Movimiento:** `src/cliente.js`
- **Fotos:** `public/img/`

```
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/
```

**Publicar en Vercel:** importar el repositorio y tocar Deploy (ya está configurado en `vercel.json`).
**Dominio propio:** agregarlo en Vercel y crear la variable `SITE_URL` con la dirección completa, por ejemplo `https://midominio.com.ar`.
