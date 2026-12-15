// Datos del consultorio. Para un cliente real, se cambian aquí y el sitio entero se actualiza.
// Todo es ficticio: el 555-01xx es un rango de teléfonos reservado para ficción en EE. UU.

export const clinic = {
  name: 'Sonrisa Clara Dental',
  // Teléfono como se muestra y como lo marca el celular.
  phoneDisplay: '(713) 555-0142',
  phoneHref: 'tel:+17135550142',
  // Número de WhatsApp sin "+" ni espacios (formato que pide wa.me).
  whatsapp: '17135550142',
  // Solo calle y barrio: sin número de casa ni código postal (es una demo).
  street: 'Westheimer Road',
  district: 'Montrose',
  city: 'Houston',
  region: 'TX',
  country: 'US',
  timeZone: 'America/Chicago',
  // Recuadro del mapa de OpenStreetMap (oeste, sur, este, norte). Muestra la zona, no una puerta.
  mapBbox: [-95.4105, 29.7365, -95.3835, 29.7525] as const,
  // Horario en formato 24 h para los datos estructurados (schema.org).
  hours: [
    { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'], opens: '08:00', closes: '18:00' },
    { days: ['Friday'], opens: '08:00', closes: '16:00' },
    { days: ['Saturday'], opens: '09:00', closes: '14:00' },
  ],
  // Domingo cerrado: el formulario no deja elegir ese día (0 = domingo en JavaScript).
  closedWeekdays: [0],
};

export const mapEmbedUrl = () => {
  const [w, s, e, n] = clinic.mapBbox;
  return `https://www.openstreetmap.org/export/embed.html?bbox=${w}%2C${s}%2C${e}%2C${n}&layer=mapnik`;
};

export const mapSearchUrl = () =>
  `https://www.openstreetmap.org/search?query=${encodeURIComponent(
    `${clinic.street}, ${clinic.district}, ${clinic.city}`,
  )}`;
