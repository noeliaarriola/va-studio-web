// Todos los textos del sitio se editan acá.
const WA = '5491144787362'
export const wa = (texto) => `https://wa.me/${WA}?text=${encodeURIComponent('Hola, VA Studio. ' + texto)}`

export const site = {
  titulo: 'VA Studio · Masajes, estética y cursos en Canning',
  descripcion:
    'Masajes, estética y cursos en Canning, zona sur. Masajes descontracturantes y relajantes, faciales, depilación definitiva, cejas, pestañas y uñas. Reservá por WhatsApp.',
  telefono: '+54 11 4478-7362',
  direccion: 'Pedro Arocena 4756, Canning',
  horario: 'Martes a sábados, de 10 a 19 h',
  mapa: 'https://www.google.com/maps/search/?api=1&query=VA+Studio+Pedro+Arocena+4756+Canning+Buenos+Aires',
  instagram: 'https://www.instagram.com/va.studio_oficial/',
}

export const menu = [
  ['servicios', 'Servicios'],
  ['nosotras', 'Nosotras'],
  ['formacion', 'Formación'],
  ['visitanos', 'Visitanos'],
]

export const hero = {
  lineas: ['Manos que', 'cuidan,', 'manos que', 'enseñan.'],
  bajada: 'Masajes, estética y formación profesional en Canning.',
  boton: 'Reservá tu turno',
  enlace: wa('Quisiera reservar un turno.'),
}

export const presentacion = {
  titulo: 'Un espacio para vos',
  texto: 'Un lugar pensado para desconectar, cuidarte y disfrutar de un momento de bienestar.',
}

export const servicios = {
  titulo: '¿Por dónde empezás?',
  lineas: [
    { nombre: 'Masajes', foto: 'masajes.webp', alt: 'Masaje descontracturante en la espalda', texto: 'Para que tu cuerpo descanse.', accion: 'Ver masajes', enlace: '#masajes' },
    { nombre: 'Estética', foto: 'estetica.webp', alt: 'Tratamiento facial con toalla en la cabeza', texto: 'Para verte y sentirte bien.', accion: 'Ver tratamientos', enlace: '#faciales' },
    { nombre: 'Formación', foto: 'cursos.webp', alt: 'Manos que practican un masaje sobre una toalla', texto: 'Para trabajar de lo que amás.', accion: 'Ver capacitaciones', enlace: '#formacion' },
  ],
}

// La carta: cada fila se despliega. Sin precios hasta tener la lista actualizada.
export const carta = [
  {
    id: 'masajes',
    nombre: 'Masajes',
    bajada: 'Cada masaje tiene su momento. ¿Cuál es el tuyo?',
    items: [
      ['Descontracturante', 'Para la tensión de espalda, cuello y hombros.'],
      ['Relajante', 'Para bajar el ritmo y descansar.'],
      ['Drenaje linfático', 'Ideal si sentís las piernas pesadas.'],
      ['Deportivo', 'Para quienes entrenan seguido.'],
      ['Modelador', 'Por zona del cuerpo.'],
      ['Reflexología', 'En los pies, por puntos.'],
    ],
    boton: 'Reservar un masaje',
    enlace: wa('Quisiera reservar un masaje.'),
  },
  {
    id: 'faciales',
    nombre: 'Faciales',
    bajada: '¿Qué le pide tu piel? Elegimos cada tratamiento según tu tipo de piel y tu estilo de vida.',
    items: [
      ['Limpieza profunda', 'Si la sentís cargada o con impurezas.'],
      ['Punta de diamante', 'Si querés una textura más suave y pareja.'],
      ['Radiofrecuencia', 'Si buscás firmeza y luminosidad.'],
      ['Peeling químico', 'Si querés renovarla.'],
      ['Dermapen', 'Si buscás un tratamiento más intensivo.'],
    ],
    boton: 'Consultar por mi piel',
    enlace: wa('Quisiera consultar qué tratamiento facial es ideal para mi piel.'),
  },
  {
    id: 'cejas-y-pestanas',
    nombre: 'Cejas y pestañas',
    bajada: 'Mirada lista desde que te levantás.',
    items: [
      ['Perfilado', 'Forma y prolijidad para tus cejas.'],
      ['Perfilado con henna', 'Más definición y color.'],
      ['Laminado y perfilado', 'Cejas peinadas y ordenadas por semanas.'],
      ['Lifting de pestañas', 'Curvatura natural, sin extensiones.'],
      ['Extensiones de pestañas', 'Clásicas, volumen y efectos rímel, aura o húmedo: del más natural al más intenso.'],
    ],
    boton: 'Reservar cejas o pestañas',
    enlace: wa('Quisiera reservar un turno de cejas y pestañas.'),
  },
  {
    id: 'unas',
    nombre: 'Uñas',
    bajada: 'El cuidado que tus manos y pies necesitan.',
    items: [
      ['Semipermanente', 'Color y brillo que duran, en manos y pies.'],
      ['Kapping', 'Una capa que refuerza tu uña natural.'],
      ['Esculpidas en gel', 'El largo y la forma que elijas.'],
    ],
    boton: 'Reservar uñas',
    enlace: wa('Quisiera reservar un turno de uñas.'),
  },
  {
    id: 'depilacion',
    nombre: 'Depilación definitiva',
    bajada: '¿Todavía te depilás con cera o maquinita?',
    items: [
      ['Láser 4D', 'Con equipo de doble cabezal.'],
      ['En fechas puntuales', 'Consultanos por la próxima y reservá tu lugar.'],
    ],
    boton: 'Consultar la próxima fecha',
    enlace: wa('Quisiera consultar por la próxima fecha de depilación definitiva.'),
  },
]

export const nosotras = {
  titulo: 'Detrás de cada cuidado',
  bajada: 'Un equipo de profesionales que te acompaña con dedicación y calidez en cada servicio.',
  equipo: [
    {
      nombre: 'Vanesa Álvarez',
      rol: 'Masajes y cosmiatría',
      foto: 'vanesa.webp',
      texto: 'Fundadora, masoterapeuta, esteticista y cosmiatra. Hace más de 16 años trabaja de lo que ama.',
      cita: 'Mi misión es darle bienestar a la gente.',
    },
    {
      nombre: 'Magali Caitano',
      rol: 'Manos y pies',
      foto: 'magali.webp',
      texto: 'Manicura. Se capacita constantemente para brindar el cuidado que tus manos y pies necesitan.',
      cita: 'Amo mi trabajo y agradezco que ustedes me sigan eligiendo siempre.',
    },
    {
      nombre: 'Ori',
      rol: 'Pestañas y cejas',
      foto: 'ori.webp',
      texto: 'Especialista en realzar miradas, en un espacio cálido y tranquilo donde te vas a sentir cómoda.',
      cita: 'Más allá de lo estético, también es un momento de relax y de amor propio.',
    },
  ],
}

export const formacion = {
  titulo: ['Formate con', 'profesionales.'],
  texto: 'Capacitaciones en masajes y estética para desarrollar tus habilidades y ampliar tus oportunidades profesionales.',
  // Cuando haya fecha, sumala al detalle. Ej.: 'Lunes 1, 8 y 15 de marzo. Cupos limitados.'
  cursos: [
    ['Masajes', 'Si te gusta cuidar a otras personas o querés sumar masajes a tu espacio.'],
    ['Extensiones de pestañas', 'Técnica clásica, desde cero. Dos días, 4 horas por día.'],
    ['Semipermanente y kapping', 'Desde cero, sin conocimientos previos. Unas 6 horas.'],
  ],
  boton: 'Consultar próximas fechas',
  enlace: wa('Quisiera consultar por las próximas fechas de las capacitaciones.'),
  foto: 'alumnas.webp',
  alt: 'Alumnas de VA Studio con sus certificados',
}

// Opiniones reales de Google (dic. 2026). Si la persona manda su foto y la autoriza: foto: 'nombre.webp'
export const resenas = {
  titulo: 'Lo que dicen de nosotras',
  dato: '5,0 en 15 opiniones de Google',
  enlace: 'https://www.google.com/maps/place/VA+Studio/@-34.8573506,-58.5006868,17z/data=!4m6!3m5!1s0x95bcd7002ea2f683:0x92cbb7da1248c3fa!8m2!3d-34.8573506!4d-58.5006868!16s%2Fg%2F11z3_l8bkp',
  lista: [
    { texto: 'Un re masaje, muy recomendable.', nombre: 'Lucas Meconcelli', servicio: 'Masajes' },
    { texto: '…las chicas son un amor. Excelente trabajo y atención.', nombre: 'Flavia Rivera', servicio: 'Faciales y manicura' },
    { texto: 'La amabilidad y empatía de Mica es inigualable! Siempre con una sonrisa!!', nombre: 'Elizabeth Luna', servicio: 'Depilación definitiva' },
  ],
}

export const galeria = {
  titulo: 'Nuestro espacio',
  fotos: [
    { foto: 'recepcion.webp', alt: 'Recepción de VA Studio, con lámparas de mimbre y plantas', w: 1000, h: 1250 },
    { foto: 'box.webp', alt: 'Gabinete de masajes con luz cálida', w: 700, h: 1672 },
    { foto: 'velas.webp', alt: 'Velas, piedras y lavanda en el gabinete', w: 750, h: 774 },
    { foto: 'flores.webp', alt: 'Uñas bordó, una vela encendida y flores frescas', w: 825, h: 1100 },
    { foto: 'facial.webp', alt: 'Limpieza facial en el gabinete', w: 618, h: 1100 },
    { foto: 'camilla.webp', alt: 'Camilla preparada a la luz de las velas', w: 682, h: 1100 },
  ],
}

export const visitanos = {
  titulo: ['Te esperamos', 'en Canning.'],
  boton: 'Reservá tu turno',
  enlace: wa('Quisiera reservar un turno.'),
  // Ficha oficial de VA Studio en Google Maps
  mapa: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3274.5!2d-58.5006868!3d-34.8573506!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bcd7002ea2f683%3A0x92cbb7da1248c3fa!2sVA%20Studio!5e0!3m2!1ses-419!2sar',
}
