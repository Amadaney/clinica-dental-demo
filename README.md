# Sonrisa Clara Dental (demo)

**🔗 Live demo / Demo en vivo: [sonrisa-clara-demo.netlify.app](https://sonrisa-clara-demo.netlify.app)** · Guía en español: [GUIA-ES.md](GUIA-ES.md)

<p align="center">
  <a href="https://sonrisa-clara-demo.netlify.app"><img src="docs/preview-desktop.png" width="76%" alt="Sonrisa Clara Dental: desktop view"></a>
  <a href="https://sonrisa-clara-demo.netlify.app"><img src="docs/preview-mobile.png" width="22%" alt="Sonrisa Clara Dental: mobile view"></a>
</p>

A bilingual (English / Spanish) website template for a small dental office. It is built to be resold and adapted to other clinics: dental, medical or aesthetic.

**Sonrisa Clara Dental is a fictional business.** The doctors, phone number, reviews and hours are made up. Demo project by Linda Liu.

| Services (desktop) | Appointment form (desktop) |
| --- | --- |
| ![Services](docs/screenshots/desktop-services.jpg) | ![Form](docs/screenshots/desktop-form.jpg) |

| Mobile, Spanish: hero | Mobile, Spanish: form |
| --- | --- |
| ![Mobile hero](docs/screenshots/mobile-hero-es.jpg) | ![Mobile form](docs/screenshots/mobile-form-es.jpg) |

Screenshots taken with the browser built into the Claude desktop app, at 1440×900 and 390×844.

## What it includes

- English at `/` and Spanish at `/es/`, with a language link in the header.
- Emergency banner with click-to-call, always visible at the top.
- Services in cards (cleanings, orthodontics, whitening, emergencies).
- "Your first visit" in four steps, team (fictional, initials instead of photos), insurance (generic text, no real brands), example reviews clearly labeled as examples, FAQ (including "Do you speak Spanish?"), hours, address and an OpenStreetMap embed.
- **Appointment request form** with accessible validation. It **sends nothing to any server**: it builds a WhatsApp message with `wa.me` and opens it, so the patient decides whether to send it. A short privacy note sits next to the form.
- SEO: title, description, canonical, `hreflang`, Open Graph and `Dentist` structured data (JSON-LD).
- Accessibility: skip link, visible focus, keyboard-friendly menu (Escape closes it), labels on every field, errors announced with `role="status"` and `aria-invalid`, focus moved to the first error.
- Subtle motion (hero entrance, card hover, one photo that "develops" from grey to color) that turns off with `prefers-reduced-motion`.

## How to run it

Requires Node 22.23 or newer (Astro 7).

```bash
npm install
```

```bash
npm run dev
```

Open http://localhost:4321. To build the static site into `dist/`:

```bash
npm run build
```

## How to adapt it to a real clinic

1. `src/data/clinic.ts`: name, phone, WhatsApp number, street, district, hours, map area.
2. `src/i18n/content.ts`: every text in English and Spanish (same keys in both).
3. `public/img/`: replace the photos (same file names, or update the components).
4. `src/styles/global.css`: brand colors are the variables at the top.
5. `astro.config.mjs`: set `site` to the real domain (used for canonical and Open Graph URLs).

## Decisions

- **Astro, static output.** A clinic site is mostly content; static HTML is fast, cheap to host and has nothing to hack.
- **Own CSS, minimal JavaScript.** About 120 lines of TypeScript in total: the mobile menu, the form and one photo animation. The FAQ uses `<details>`, so it works without JavaScript.
- **No backend for the form.** Health-related data never touches a server we control, so there is no database to secure. WhatsApp is how many Hispanic patients already talk to their clinic.
- **Two dependencies besides Astro:** `@fontsource-variable/red-hat-display` and `@fontsource-variable/red-hat-text`. They serve the fonts from the site itself, so visitors' IP addresses are not sent to Google Fonts.
- **Team without photos.** Using real people's photos for fictional doctors would be misleading, so the team uses initials.

### Why this palette and type (5 lines)

1. Warm stone ground (`#eeecea`) instead of clinical white: it feels like a calm waiting room, not a hospital.
2. Muted olive green (`#5c6b54`) as the only accent: it reads as health and care without the generic "clinic blue".
3. Near-black warm ink (`#333231`) for text, at 12:1 contrast; every text color passes WCAG AA.
4. Red Hat Display / Red Hat Text: a friendly, steady sans-serif pair that stays clear at small sizes and handles Spanish accents well.
5. One accent, one button style and one radius scale keep the page calm and trustworthy.

## Photo credits

All photos come from Wikimedia Commons under Creative Commons licenses. They are stand-ins for the clinic's own photos.

| File | Source | Author | License |
| --- | --- | --- | --- |
| `hero-room-*` | [Dental treatment room featuring equipment and a chair in a modern clinic](https://commons.wikimedia.org/wiki/File:Dental_treatment_room_featuring_equipment_and_a_chair_in_a_modern_clinic.jpg) | Shixart1985 | CC BY 2.0 |
| `cleaning-*` | [Dental instruments, tools, and equipment on a tray in a dentist's office](https://commons.wikimedia.org/wiki/File:Dental_instruments,_tools,_and_equipment_on_a_tray_in_a_dentist%27s_office.jpg) | Harrison Keely | CC BY 4.0 |
| `orthodontics-*` | [Aligner on Table v2 (2)](https://commons.wikimedia.org/wiki/File:Aligner_on_Table_v2_(2).jpg) | ClearCorrect | CC BY-SA 3.0 |
| `whitening-*` | [Preparing Teeth Whitening Materials for Dental Treatment](https://commons.wikimedia.org/wiki/File:Preparing_Teeth_Whitening_Materials_for_Dental_Treatment.jpg) | Jameswasswa | CC BY-SA 4.0 |
| `emergency-*` | [A dental professional in protective gear is preparing to use an orange dental device](https://commons.wikimedia.org/wiki/File:A_dental_professional_in_protective_gear_is_preparing_to_use_an_orange_dental_device.jpg) | Shixart1985 | CC BY 2.0 |
| `first-visit-*` | [Child receives dental care in a clinic with a smiling dentist](https://commons.wikimedia.org/wiki/File:Child_receives_dental_care_in_a_clinic_with_a_smiling_dentist.jpg) | Shixart1985 | CC BY 2.0 |

Photos were resized and cropped. The same list, with license links, is in the site footer and in `src/data/photo-credits.json`. Map data © OpenStreetMap contributors.

## What I'd improve next

- Real photos of the clinic and team (the biggest trust signal).
- Convert photos to WebP/AVIF with Astro's `<Picture>` to cut weight further.
- A privacy-friendly analytics option (for example Plausible) so the clinic can see which services people look at.
- Separate pages per service for local SEO ("teeth whitening Houston").
- Load the map only after a click, so no third-party request happens on page load.
- A real booking system if the clinic uses one (the form can link to it instead).
- `npm audit` reports a moderate issue in `svgo`, a build-time dependency of Astro; it does not ship to visitors. Update Astro when a fix is released.
