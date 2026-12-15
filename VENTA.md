# Cómo vender esta plantilla

## A quién

- **Consultorios dentales pequeños (1 a 4 sillones)** con pacientes hispanos en EE. UU.: Houston, Dallas, San Antonio, Miami, Los Ángeles, Phoenix, Chicago. Muchos tienen una web vieja, solo Facebook o una página de Google sin sitio.
- **Dentistas en LatAm** que atienden turistas o expatriados (Cancún, Tijuana, Medellín, Guayaquil, Costa Rica): el inglés/español es justo lo que necesitan.
- Con pocos cambios: **ortodoncistas, pediatras, fisioterapeutas, dermatólogos, clínicas de estética, veterinarias.**

Señales de un buen cliente: reseñas buenas en Google pero web mala o inexistente, anuncian "Se habla español", usan WhatsApp Business.

## Qué se personaliza (y cuánto tarda)

| Qué | Dónde | Tiempo |
| --- | --- | --- |
| Nombre, teléfono, WhatsApp, dirección, horario, mapa | `src/data/clinic.ts` | 30 min |
| Textos de servicios, equipo, seguros, FAQ en 2 idiomas | `src/i18n/content.ts` | 2 a 4 h |
| Colores de la marca y logo | `global.css` (variables) + `Header.astro` | 1 h |
| Fotos del cliente (recortar y optimizar) | `public/img/` | 1 a 2 h |
| Dominio, Netlify, Google Business y revisión final | | 1 a 2 h |

**Entrega realista: 3 a 5 días hábiles**, casi todo esperando que el cliente mande fotos y textos. Pídelos el primer día con una lista.

## Precio sugerido

- **Landing (esta página, bilingüe, lista para publicar): USD 200 a 350.**
  - 200: con sus textos y fotos listos, sin cambios de estructura.
  - 350: con redacción de textos en los dos idiomas, fotos optimizadas y alta en Google Business.
- **Mantenimiento: USD 30 a 60 al mes.** Incluye hosting (Netlify gratis o barato), cambios de horario, promociones, nuevas reseñas y revisar que todo funcione.
- Extras (cobrar aparte): páginas por servicio para SEO local (USD 50 a 80 c/u), dominio (lo paga el cliente a su nombre), sesión de fotos coordinada con un fotógrafo local.

Pide 50 % al empezar y 50 % al publicar. El dominio siempre a nombre del cliente.

## Mensaje corto para ofrecerla

**Español (WhatsApp o mensaje de Google):**

> Hola, Dr./Dra. [Apellido]. Soy Linda, desarrolladora web. Vi que su consultorio atiende en español y tiene muy buenas reseñas, pero su página no muestra eso a primera vista. Hice un ejemplo de sitio bilingüe para dentistas: carga rápido en el celular, tiene botón de llamada para emergencias y los pacientes piden cita por WhatsApp. Se lo puedo adaptar con sus datos y fotos en menos de una semana. ¿Le mando el link para que lo vea?

**English:**

> Hi Dr. [Last name], I'm Linda, a web developer. Your office has great reviews and serves Spanish-speaking patients, but your website doesn't show that right away. I built a sample bilingual site for dental offices: fast on phones, a tap-to-call emergency button, and appointment requests by WhatsApp. I can set it up with your info and photos in under a week. Can I send you the link?

## Qué decir si preguntan

- **"¿Y si quiero un sistema de citas en línea?"** Si ya usan uno (Zocdoc, NexHealth, el de su software), el botón lleva directo ahí.
- **"¿Es seguro con datos de pacientes?"** El sitio no guarda ningún dato: el mensaje lo manda el paciente desde su WhatsApp.
- **"¿Puedo cambiar cosas yo?"** Sí, con el plan de mantenimiento se lo cambio en 24 h; o le enseño a editar los textos.

## Antes de mostrarla

- Publica la demo en Netlify para tener un link que mandar.
- Cambia el idioma por defecto si el cliente es de LatAm (en `astro.config.mjs`, `defaultLocale: 'es'`, y mover las páginas).
