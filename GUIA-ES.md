# Guía del código (para Linda)

Esta guía explica cómo está hecho el sitio para que puedas modificarlo y defenderlo en una entrevista o con un cliente.

## 1. La idea en una frase

Es un sitio **estático** hecho con **Astro**: al correr `npm run build`, Astro convierte los componentes en HTML puro dentro de `dist/`. No hay servidor ni base de datos. Eso lo hace rápido, barato (hosting gratis en Netlify) y seguro.

## 2. Dónde está cada cosa

```
src/
  data/clinic.ts          ← datos del consultorio (teléfono, WhatsApp, dirección, horario, mapa)
  data/photo-credits.json ← autor y licencia de cada foto
  i18n/content.ts         ← TODOS los textos, en inglés (en) y español (es)
  layouts/Base.astro      ← el <head>: SEO, Open Graph, datos estructurados, fuentes
  components/             ← una sección = un componente
    Home.astro            ← arma la página completa con todas las secciones
    Header.astro          ← banner de emergencias + menú (+ script del menú móvil)
    Hero.astro, Services.astro, FirstVisit.astro, Team.astro, Insurance.astro,
    Reviews.astro, AppointmentForm.astro, Faq.astro, Visit.astro, Footer.astro
  scripts/appointment.ts  ← validación del formulario y mensaje de WhatsApp
  scripts/motion.ts       ← animación de la foto que "se revela"
  styles/global.css       ← todos los estilos (CSS propio)
  pages/index.astro       ← ruta "/" (inglés)
  pages/es/index.astro    ← ruta "/es/" (español)
public/                   ← archivos que se copian tal cual: fotos, favicon, share.jpg
```

## 3. Cómo funciona el bilingüe

- `content.ts` tiene dos objetos, `en` y `es`, con **las mismas claves**. TypeScript obliga a que `es` tenga la misma forma que `en` (`const es: Content = ...`), así que si olvidas traducir un texto, el editor te marca error.
- Cada componente recibe `lang` como prop y lee su parte: `const t = content[lang].services;`.
- Las dos páginas (`pages/index.astro` y `pages/es/index.astro`) solo llaman a `<Home lang="en" />` o `<Home lang="es" />`. Una sola plantilla, dos idiomas.
- En `Base.astro` se ponen `<html lang>` y los `<link rel="alternate" hreflang>` para que Google sepa que hay dos versiones.

**Si te preguntan "¿por qué no usaste una librería de i18n?":** para dos idiomas y una página, un objeto tipado es más simple, no agrega dependencias y TypeScript revisa que no falte nada.

## 4. El formulario (lo más importante para defender)

Archivo: `components/AppointmentForm.astro` + `scripts/appointment.ts`.

1. El HTML tiene `novalidate` para que el navegador no muestre sus globitos propios; nosotros validamos con mensajes claros en el idioma de la página.
2. Cada campo tiene un `<label for>` visible y un `<p class="field__error">` debajo, conectado con `aria-describedby`. Así el lector de pantalla lee el error junto con el campo.
3. Al enviar (`submit`), el script revisa: nombre (2+ letras), teléfono (10+ dígitos), servicio, fecha (no pasada y no domingo) y si es primera visita.
4. Si hay errores: marca los campos con `aria-invalid="true"`, escribe el error debajo, pone en la línea de estado (`role="status"`) "Hay 2 campos por corregir" y **mueve el foco al primer campo con error**. Esto cumple WCAG (errores identificados y anunciados).
5. Si todo está bien: arma el texto y abre `https://wa.me/<número>?text=<mensaje>`. `encodeURIComponent` convierte espacios y tildes en algo válido para una URL.

**Si te preguntan por privacidad:** el formulario no hace `fetch` ni `POST` a ningún lado. Los datos solo salen si la persona aprieta "enviar" dentro de WhatsApp. Por eso no hace falta base de datos ni cumplir con guardar datos de salud (en EE. UU. eso toca HIPAA). El aviso junto al formulario lo dice en palabras simples.

**Cómo pasan los textos al script:** el componente Astro corre en el build, pero el script corre en el navegador. Por eso los mensajes de error se guardan en `data-config` (un JSON en un atributo) y el script los lee con `JSON.parse(form.dataset.config)`.

## 5. Accesibilidad (AA)

- **Enlace "Saltar al contenido"**: es lo primero al presionar Tab; lleva a `<main id="main">`.
- **Foco visible**: `:focus-visible` dibuja un anillo verde de 3px; en fondos oscuros es claro (al final de `global.css`).
- **Menú móvil**: el botón tiene `aria-expanded` (true/false) y `aria-controls`; se cierra con Escape y devuelve el foco al botón.
- **FAQ**: usa `<details>`/`<summary>`, que ya funcionan con teclado y lector de pantalla sin JavaScript.
- **Contraste**: texto principal 12:1, texto gris 5.3:1, botón verde con texto blanco 5.6:1. Todo pasa AA (mínimo 4.5:1).
- **Estrellas de reseñas**: `role="img"` con `aria-label="5 de 5 estrellas"` para que no lea "estrella estrella estrella…".
- **Movimiento**: si el sistema tiene "reducir movimiento", `motion.ts` no anima nada y el CSS apaga transiciones con `@media (prefers-reduced-motion: reduce)`.

## 6. SEO

En `Base.astro`:
- `<title>` y `<meta name="description">` distintos por idioma.
- `canonical` y `hreflang` (inglés, español y `x-default`).
- Open Graph (`og:title`, `og:image`...): así se ve el link al compartirlo por WhatsApp o Facebook. La imagen es `public/share.jpg` (1200×630).
- **Datos estructurados** `Dentist` (JSON-LD de schema.org): nombre, teléfono, dirección, horario e idiomas. Google los usa para el panel de negocio local. Se generan desde `clinic.ts`, así nunca se desincronizan con lo que se ve.

## 7. Estilos

- Todo está en `global.css`, ordenado en 10 bloques numerados.
- Arriba están las **variables** (`--bg`, `--accent`...). Para la marca de otro cliente, cambias esas 5 o 6 líneas.
- Diseño "mobile-friendly" con 3 cortes: 1180px (aparece el menú hamburguesa), 1023px (las columnas pasan a una) y 639px (teléfono).
- Grids con `grid-template-columns`; sin frameworks.

## 8. Decisiones que puedes explicar

| Pregunta | Respuesta corta |
| --- | --- |
| ¿Por qué Astro? | Genera HTML estático, sin JavaScript de más. Ideal para sitios de contenido. |
| ¿Por qué no Tailwind? | CSS propio con variables es más fácil de leer y personalizar por cliente. |
| ¿Por qué fuentes locales? | Para no enviar la IP de los pacientes a Google Fonts y cargar más rápido. |
| ¿Por qué WhatsApp? | Muchos pacientes hispanos ya hablan con su consultorio por WhatsApp. Y evita guardar datos. |
| ¿Por qué iniciales en el equipo? | Los doctores son ficticios; usar fotos de personas reales sería engañoso. |
| ¿Por qué el 555? | El rango 555-01xx está reservado para ficción en EE. UU.; nunca llama a nadie real. |

## 9. Cosas a cambiar para un cliente real

1. `clinic.ts`: teléfono, WhatsApp, calle, barrio, horario, recuadro del mapa (`mapBbox`: busca la zona en openstreetmap.org → Compartir → HTML para copiar los números).
2. `content.ts`: textos, nombres reales del equipo, quitar el aviso de reseñas de ejemplo y poner reseñas reales (con permiso).
3. Fotos propias en `public/img/` y créditos en `photo-credits.json` (o borrar los créditos si las fotos son del cliente).
4. `astro.config.mjs`: el dominio real en `site`.
5. Footer: quitar la línea de demo (`footer.demo` en `content.ts`).

## 10. Comandos

- `npm run dev`: servidor local con recarga automática.
- `npm run build`: genera `dist/` (lo que se sube a Netlify).
- `npm run preview`: sirve `dist/` para revisarlo antes de publicar.
