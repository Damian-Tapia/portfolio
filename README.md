# Portfolio · Damian Tapia

Portfolio personal de **Damian Tapia**, Frontend Developer y UI/UX Designer en Ciudad de México.
Identidad visual de Día de Muertos en registro editorial: paleta tierra mexicana, papel picado,
cempasúchiles y veladoras.

→ [damian-dev.online](https://damian-dev.online)

## Stack

Next.js 14 (App Router) · React 18 · JavaScript · CSS con custom properties.
Sin librerías de UI ni frameworks de estilos.

## Estructura

```
├── app/
│   ├── layout.jsx              # metadatos, fuentes, JSON-LD (schema.org Person)
│   ├── page.jsx                # home: orden de secciones y estado del modal
│   ├── sitemap.js              # se genera desde los casos
│   └── proyectos/[slug]/       # página de caso de estudio (SSG, una por caso)
├── hifi/
│   ├── config.js               # contacto, enlaces y ruta del CV
│   ├── copy.jsx                # copy ES/EN del chrome del sitio
│   ├── projects/projects.jsx   # casos de estudio (fuente única de verdad)
│   ├── motifs.jsx              # composiciones abstractas para casos sin imagen
│   ├── papel-picado.jsx        # papel picado, cempasúchiles y veladoras (SVG)
│   ├── sections.jsx            # componentes de todas las secciones
│   ├── tokens.css              # paleta y sistema tipográfico
│   └── styles.css              # estilos globales
```

### Dónde se edita qué

| Quiero cambiar… | Archivo |
|---|---|
| Un caso de estudio (copy, stack, imagen) | `hifi/projects/projects.jsx` |
| Textos de hero, proceso, sobre mí, skills, contacto | `hifi/copy.jsx` |
| Correo, LinkedIn, GitHub, CV | `hifi/config.js` |
| Orden de las secciones | `app/page.jsx` |
| Colores y tipografía | `hifi/tokens.css` |

Añadir un caso: agregar una entrada a `CASES` con `tier: 'primary'` o `'secondary'`.
La home, el modal, la ruta `/proyectos/[slug]` y el sitemap se actualizan solos.

### CV

El PDF vive en `public/damian-tapia-cv.pdf` y la ruta se declara en
`hifi/config.js` (`CV_URL`). Para reemplazarlo, sustituye el archivo
conservando el nombre. Si pones `CV_URL` en `null`, los enlaces al CV
dejan de renderizarse en lugar de quedar rotos.


## Correr localmente

```bash
npm install
```

```bash
npm run dev
```

→ `http://localhost:3000`

## Build de producción

```bash
npm run build
```

```bash
npm run start
```

## Licencia

© 2026 Manlio Damián Tapia
