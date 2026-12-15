// Todos los textos del sitio en inglés (en) y español (es).
// Las dos versiones tienen las mismas claves: si agregas una en "en", agrégala también en "es".

export type Lang = 'en' | 'es';

export const languages: Record<Lang, { label: string; path: string; locale: string }> = {
  en: { label: 'English', path: '/', locale: 'en_US' },
  es: { label: 'Español', path: '/es/', locale: 'es_US' },
};

const en = {
  meta: {
    title: 'Sonrisa Clara Dental: bilingual dentist in Montrose, Houston',
    description:
      'Family dental office in Houston with English and Spanish care: cleanings, braces, whitening and emergency visits. Open Saturdays.',
  },
  skip: 'Skip to content',
  emergency: { text: 'Dental emergency?', call: 'Call' },
  nav: {
    label: 'Main',
    services: 'Services',
    team: 'Dentists',
    insurance: 'Insurance',
    faq: 'Questions',
    visit: 'Visit',
    menu: 'Menu',
    book: 'Request an appointment',
    switchTo: 'Ver en español',
  },
  hero: {
    title: 'Bilingual dental office in Houston',
    lead: 'Cleanings, braces, whitening and emergency visits, in English or Spanish. In Montrose, open Saturdays from 9 am.',
    primary: 'Request an appointment',
    secondary: 'See the services',
    alt: 'A bright dental treatment room with a cream-colored chair next to a window',
  },
  services: {
    title: 'Dental care for adults and children.',
    muted: 'One office for the whole family.',
    lead: 'Most visits take under an hour. We explain each step and its cost before we start.',
    items: [
      {
        id: 'cleaning',
        title: 'Cleanings and check-ups',
        body: 'A cleaning, an exam and X-rays when you need them. We suggest a visit every six months.',
        alt: 'Dental instruments laid out on a tray',
      },
      {
        id: 'orthodontics',
        title: 'Braces and clear aligners',
        body: 'Metal braces or clear aligners for teens and adults, with a written plan before you start.',
        alt: 'A clear dental aligner on a white table',
      },
      {
        id: 'whitening',
        title: 'Teeth whitening',
        body: 'Whitening in the office in one visit, or trays made for your teeth to use at home.',
        alt: 'A dentist in gloves preparing whitening materials',
      },
      {
        id: 'emergency',
        title: 'Emergency visits',
        body: 'Tooth pain, a broken tooth or a lost filling. Call us and we look for a time that same day.',
        alt: 'A dental professional holding a curing light',
      },
    ],
  },
  firstVisit: {
    title: 'Your first visit, step by step',
    lead: 'New patients usually spend about an hour with us the first time.',
    alt: 'A dentist smiling at a young boy sitting in a chair',
    steps: [
      { title: 'Send your request', body: 'Use the form below. We confirm a time by WhatsApp or phone.' },
      { title: 'Arrive 15 minutes early', body: 'Fill in a short health form on paper or a tablet, in English or Spanish.' },
      { title: 'Exam and X-rays', body: 'Your dentist shows you the X-rays on a screen and explains what they see.' },
      { title: 'Leave with a plan', body: 'You get a written treatment plan with the price of each step.' },
    ],
  },
  team: {
    title: 'Three dentists and a hygienist.',
    muted: 'All four speak English and Spanish.',
    people: [
      { initials: 'EV', name: 'Dr. Elena Varela, DDS', role: 'General and family dentistry', note: 'Sees children from age 2' },
      { initials: 'MR', name: 'Dr. Mateo Rendón, DMD', role: 'Orthodontics', note: 'Braces and clear aligners' },
      { initials: 'TI', name: 'Dr. Tomás Iriarte, DDS', role: 'Emergency and restorative care', note: 'Fillings, crowns and root canals' },
      { initials: 'LB', name: 'Lucía Benítez, RDH', role: 'Dental hygienist', note: 'Cleanings and home-care tips' },
    ],
  },
  insurance: {
    title: 'Insurance and payment',
    lead: 'Bring your insurance card to your first visit. We check what your plan covers before any treatment.',
    items: [
      'Most PPO dental plans',
      'Medicaid and CHIP for children',
      'HSA and FSA cards',
      'Cash, debit and credit cards',
      'Monthly payments for braces and aligners',
      'A yearly savings plan if you have no insurance',
    ],
    note: 'Not sure about your plan? Call us with your card in hand and we check it on the phone.',
  },
  reviews: {
    title: 'What patients say',
    tag: 'Example reviews for this demo. They are not from real patients.',
    starsLabel: '5 out of 5 stars',
    items: [
      { quote: 'They explained everything in Spanish to my mom and in English to me. Nobody felt left out.', name: 'Example patient, Montrose' },
      { quote: 'I broke a tooth on a Saturday morning and they saw me before noon.', name: 'Example patient, Heights' },
      { quote: 'My son was scared of the dentist. Now he asks when his next cleaning is.', name: 'Example patient, Bellaire' },
    ],
  },
  form: {
    title: 'Request an appointment',
    lead: 'Fill in the form and WhatsApp opens with your message ready. We reply within one business day.',
    privacyTitle: 'Your privacy',
    privacy:
      'This form does not send or save your data on any server. It only prepares a WhatsApp message on your phone or computer, and you decide whether to send it. Please do not include medical details.',
    name: 'Full name',
    phone: 'Phone',
    phoneHint: 'We use it to confirm your time.',
    service: 'Service',
    servicePlaceholder: 'Choose a service',
    serviceOptions: ['Cleaning and check-up', 'Braces or clear aligners', 'Teeth whitening', 'Emergency visit', 'Something else'],
    date: 'Preferred date',
    dateHint: 'Monday to Saturday. We are closed on Sundays.',
    firstVisit: 'Is this your first visit?',
    yes: 'Yes',
    no: 'No',
    submit: 'Send request by WhatsApp',
    after: 'If WhatsApp does not open, call us at',
    errors: {
      name: 'Write your full name.',
      phone: 'Write a phone number with at least 10 digits.',
      service: 'Choose the service you need.',
      date: 'Choose a preferred date.',
      datePast: 'Choose a date from today on.',
      dateSunday: 'We are closed on Sundays. Choose another day.',
      firstVisit: 'Tell us if this is your first visit.',
      summaryOne: 'There is 1 field to fix.',
      summaryMany: 'There are {n} fields to fix.',
    },
    opened: 'WhatsApp opened in a new tab with your message. Send it there to finish your request.',
    message: {
      greeting: 'Hello, Sonrisa Clara Dental. I would like to request an appointment.',
      name: 'Name',
      phone: 'Phone',
      service: 'Service',
      date: 'Preferred date',
      firstVisit: 'First visit',
    },
  },
  faq: {
    title: 'Questions patients ask',
    items: [
      {
        q: 'Do you speak Spanish?',
        a: 'Yes. Our dentists, hygienist and front desk speak English and Spanish, and our forms come in both languages.',
      },
      {
        q: 'Do you see children?',
        a: 'Yes, from age 2. Parents can stay in the room during the whole visit.',
      },
      {
        q: 'What if I do not have insurance?',
        a: 'You can pay per visit or join our yearly savings plan. We give you the price before any treatment.',
      },
      {
        q: 'What counts as a dental emergency?',
        a: 'Strong tooth pain, a broken or knocked-out tooth, a lost filling or swelling in your mouth. If your face is very swollen or you have trouble breathing or swallowing, call 911.',
      },
      {
        q: 'Where do I park?',
        a: 'There is free parking behind the building, and the office is on the ground floor.',
      },
    ],
  },
  visit: {
    title: 'Hours and location',
    lead: 'On Westheimer Road in Montrose, ten minutes from downtown Houston.',
    addressLabel: 'Address',
    hoursLabel: 'Hours',
    phoneLabel: 'Phone',
    days: ['Monday to Thursday', 'Friday', 'Saturday', 'Sunday'],
    times: ['8 am to 6 pm', '8 am to 4 pm', '9 am to 2 pm', 'Closed'],
    directions: 'Get directions',
    mapTitle: 'Map of the Montrose area in Houston',
  },
  footer: {
    tagline: 'Bilingual family dentistry in Montrose, Houston.',
    demo: 'Demo project by Linda Liu. Sonrisa Clara Dental is a fictional business: names, phone, reviews and prices are not real.',
    credits: 'Photographs via Wikimedia Commons',
    mapCredit: 'Map data © OpenStreetMap contributors',
    license: 'license',
    by: 'by',
  },
};

export type Content = typeof en;

const es: Content = {
  meta: {
    title: 'Sonrisa Clara Dental: dentista bilingüe en Montrose, Houston',
    description:
      'Consultorio dental familiar en Houston con atención en español e inglés: limpiezas, ortodoncia, blanqueamiento y emergencias. Abierto los sábados.',
  },
  skip: 'Saltar al contenido',
  emergency: { text: '¿Emergencia dental?', call: 'Llame al' },
  nav: {
    label: 'Principal',
    services: 'Servicios',
    team: 'Dentistas',
    insurance: 'Seguros',
    faq: 'Preguntas',
    visit: 'Visítenos',
    menu: 'Menú',
    book: 'Pedir una cita',
    switchTo: 'View in English',
  },
  hero: {
    title: 'Consultorio dental bilingüe en Houston',
    lead: 'Limpiezas, ortodoncia, blanqueamiento y emergencias, en español o inglés. En Montrose, abierto los sábados desde las 9 am.',
    primary: 'Pedir una cita',
    secondary: 'Ver los servicios',
    alt: 'Un consultorio dental luminoso con un sillón color crema junto a una ventana',
  },
  services: {
    title: 'Atención dental para adultos y niños.',
    muted: 'Un solo consultorio para toda la familia.',
    lead: 'La mayoría de las visitas dura menos de una hora. Le explicamos cada paso y su costo antes de empezar.',
    items: [
      {
        id: 'cleaning',
        title: 'Limpiezas y chequeos',
        body: 'Limpieza, revisión y radiografías cuando las necesite. Recomendamos una visita cada seis meses.',
        alt: 'Instrumentos dentales ordenados en una bandeja',
      },
      {
        id: 'orthodontics',
        title: 'Brackets y alineadores',
        body: 'Brackets metálicos o alineadores transparentes para adolescentes y adultos, con un plan por escrito.',
        alt: 'Un alineador dental transparente sobre una mesa blanca',
      },
      {
        id: 'whitening',
        title: 'Blanqueamiento dental',
        body: 'Blanqueamiento en el consultorio en una visita, o férulas hechas a su medida para usar en casa.',
        alt: 'Una dentista con guantes prepara materiales de blanqueamiento',
      },
      {
        id: 'emergency',
        title: 'Emergencias',
        body: 'Dolor de muela, un diente roto o un empaste caído. Llámenos y buscamos un espacio ese mismo día.',
        alt: 'Una profesional dental sostiene una lámpara de fotocurado',
      },
    ],
  },
  firstVisit: {
    title: 'Su primera visita, paso a paso',
    lead: 'La primera vez, los pacientes nuevos suelen pasar cerca de una hora con nosotros.',
    alt: 'Una dentista sonríe a un niño sentado en una silla',
    steps: [
      { title: 'Envíe su solicitud', body: 'Use el formulario de abajo. Le confirmamos la hora por WhatsApp o por teléfono.' },
      { title: 'Llegue 15 minutos antes', body: 'Llene un formulario de salud corto, en papel o tableta, en español o inglés.' },
      { title: 'Revisión y radiografías', body: 'Su dentista le muestra las radiografías en una pantalla y le explica lo que ve.' },
      { title: 'Salga con un plan', body: 'Recibe un plan de tratamiento por escrito con el precio de cada paso.' },
    ],
  },
  team: {
    title: 'Tres dentistas y una higienista.',
    muted: 'Los cuatro hablan español e inglés.',
    people: [
      { initials: 'EV', name: 'Dra. Elena Varela, DDS', role: 'Odontología general y familiar', note: 'Atiende niños desde los 2 años' },
      { initials: 'MR', name: 'Dr. Mateo Rendón, DMD', role: 'Ortodoncia', note: 'Brackets y alineadores' },
      { initials: 'TI', name: 'Dr. Tomás Iriarte, DDS', role: 'Emergencias y restauraciones', note: 'Empastes, coronas y endodoncias' },
      { initials: 'LB', name: 'Lucía Benítez, RDH', role: 'Higienista dental', note: 'Limpiezas y consejos de cuidado en casa' },
    ],
  },
  insurance: {
    title: 'Seguros y formas de pago',
    lead: 'Traiga su tarjeta del seguro a la primera visita. Revisamos qué cubre su plan antes de cualquier tratamiento.',
    items: [
      'La mayoría de los planes dentales PPO',
      'Medicaid y CHIP para niños',
      'Tarjetas HSA y FSA',
      'Efectivo, débito y crédito',
      'Pagos mensuales para brackets y alineadores',
      'Un plan de ahorro anual si no tiene seguro',
    ],
    note: '¿No sabe si su plan aplica? Llámenos con su tarjeta a la mano y lo revisamos por teléfono.',
  },
  reviews: {
    title: 'Lo que dicen los pacientes',
    tag: 'Reseñas de ejemplo para esta demo. No son de pacientes reales.',
    starsLabel: '5 de 5 estrellas',
    items: [
      { quote: 'Le explicaron todo en español a mi mamá y en inglés a mí. Nadie se quedó sin entender.', name: 'Paciente de ejemplo, Montrose' },
      { quote: 'Se me rompió un diente un sábado en la mañana y me atendieron antes del mediodía.', name: 'Paciente de ejemplo, Heights' },
      { quote: 'Mi hijo le tenía miedo al dentista. Ahora pregunta cuándo le toca la próxima limpieza.', name: 'Paciente de ejemplo, Bellaire' },
    ],
  },
  form: {
    title: 'Pedir una cita',
    lead: 'Llene el formulario y se abre WhatsApp con su mensaje listo. Respondemos en un día hábil.',
    privacyTitle: 'Su privacidad',
    privacy:
      'Este formulario no envía ni guarda sus datos en ningún servidor. Solo prepara un mensaje de WhatsApp en su teléfono o computadora, y usted decide si lo envía. Por favor, no incluya detalles médicos.',
    name: 'Nombre completo',
    phone: 'Teléfono',
    phoneHint: 'Lo usamos para confirmar su hora.',
    service: 'Servicio',
    servicePlaceholder: 'Elija un servicio',
    serviceOptions: ['Limpieza y chequeo', 'Brackets o alineadores', 'Blanqueamiento dental', 'Emergencia', 'Otro'],
    date: 'Fecha preferida',
    dateHint: 'De lunes a sábado. Los domingos está cerrado.',
    firstVisit: '¿Es su primera visita?',
    yes: 'Sí',
    no: 'No',
    submit: 'Enviar solicitud por WhatsApp',
    after: 'Si WhatsApp no se abre, llámenos al',
    errors: {
      name: 'Escriba su nombre completo.',
      phone: 'Escriba un teléfono de al menos 10 dígitos.',
      service: 'Elija el servicio que necesita.',
      date: 'Elija una fecha preferida.',
      datePast: 'Elija una fecha desde hoy en adelante.',
      dateSunday: 'Los domingos está cerrado. Elija otro día.',
      firstVisit: 'Díganos si es su primera visita.',
      summaryOne: 'Hay 1 campo por corregir.',
      summaryMany: 'Hay {n} campos por corregir.',
    },
    opened: 'WhatsApp se abrió en otra pestaña con su mensaje. Envíelo desde allí para terminar su solicitud.',
    message: {
      greeting: 'Hola, Sonrisa Clara Dental. Quisiera pedir una cita.',
      name: 'Nombre',
      phone: 'Teléfono',
      service: 'Servicio',
      date: 'Fecha preferida',
      firstVisit: 'Primera visita',
    },
  },
  faq: {
    title: 'Preguntas frecuentes',
    items: [
      {
        q: '¿Hablan español?',
        a: 'Sí. Nuestros dentistas, la higienista y la recepción hablan español e inglés, y los formularios están en los dos idiomas.',
      },
      {
        q: '¿Atienden a niños?',
        a: 'Sí, desde los 2 años. Mamá o papá pueden quedarse en la sala durante toda la visita.',
      },
      {
        q: '¿Y si no tengo seguro?',
        a: 'Puede pagar por visita o unirse a nuestro plan de ahorro anual. Le damos el precio antes de cualquier tratamiento.',
      },
      {
        q: '¿Qué cuenta como emergencia dental?',
        a: 'Dolor fuerte de muela, un diente roto o caído, un empaste que se salió o hinchazón en la boca. Si tiene la cara muy hinchada o le cuesta respirar o tragar, llame al 911.',
      },
      {
        q: '¿Dónde me estaciono?',
        a: 'Hay estacionamiento gratis detrás del edificio, y el consultorio está en la planta baja.',
      },
    ],
  },
  visit: {
    title: 'Horario y ubicación',
    lead: 'En Westheimer Road, en Montrose, a diez minutos del centro de Houston.',
    addressLabel: 'Dirección',
    hoursLabel: 'Horario',
    phoneLabel: 'Teléfono',
    days: ['Lunes a jueves', 'Viernes', 'Sábado', 'Domingo'],
    times: ['8 am a 6 pm', '8 am a 4 pm', '9 am a 2 pm', 'Cerrado'],
    directions: 'Cómo llegar',
    mapTitle: 'Mapa de la zona de Montrose en Houston',
  },
  footer: {
    tagline: 'Odontología familiar bilingüe en Montrose, Houston.',
    demo: 'Proyecto demo de Linda Liu. Sonrisa Clara Dental es un negocio ficticio: los nombres, el teléfono, las reseñas y los precios no son reales.',
    credits: 'Fotografías de Wikimedia Commons',
    mapCredit: 'Datos del mapa © colaboradores de OpenStreetMap',
    license: 'licencia',
    by: 'de',
  },
};

export const content: Record<Lang, Content> = { en, es };
