/**
 * Contenido demo de Axtral.
 * Edita este archivo para cambiar textos, navegación y datos de contacto
 * sin tocar los componentes.
 */
export const site = {
  name: "Axtral",
  title: "Axtral",
  tagline:
    "Diseño, software e IA para marcas que quieren moverse distinto.",
  description:
    "Pensamos, diseñamos y construimos productos digitales con criterio: webs, sistemas y automatizaciones.",
  location: "Lima, Perú",
  email: "hola@axtral.com",
  availability: "Agenda abierta para 2026",
  year: "2026",
  nav: [
    { label: "Inicio", href: "#inicio" },
    { label: "Estudio", href: "#estudio" },
    { label: "Servicios", href: "#servicios" },
    { label: "Contacto", href: "#contacto" },
  ],
  services: [
    {
      title: "Presencia web",
      description:
        "Sitios que explican lo que haces y sostienen tu marca en el tiempo.",
      tags: ["Next.js", "Diseño responsive", "SEO", "Contenido", "Animaciones"],
    },
    {
      title: "Páginas de conversión",
      description:
        "Una página con un objetivo claro: que quien entra, actúe.",
      tags: ["Estrategia", "Copy", "Formularios", "Campañas", "Medición"],
    },
    {
      title: "Sistemas a medida",
      description:
        "Software que se adapta a cómo trabaja tu equipo, no al revés.",
      tags: ["Web apps", "Paneles", "APIs", "Integraciones", "IA"],
    },
    {
      title: "Productos móviles",
      description:
        "Apps cuidadas para iOS y Android, de la idea a la tienda.",
      tags: ["iOS & Android", "Prototipos", "Figma", "Apps web", "Interfaces"],
    },
  ],
  pricing: [
    {
      index: "01",
      title: "Catálogo & pedidos",
      accent: "para vender sin fricción.",
      description:
        "Tus productos, precios y pedidos en un solo enlace. Tus clientes eligen y tú recibes el pedido armado.",
      delivery: "A coordinar",
      price: "S/ 400 – 1,200",
      priceNote: "Según el número de productos.",
      features: [
        "Hasta 40 productos con foto, precio y descripción",
        "Pedido directo a tu WhatsApp",
        "Código QR para mesas, vitrina o empaques",
        "Te enseñamos a editar precios",
      ],
      cta: "Quiero mi catálogo",
    },
    {
      index: "02",
      title: "Página de lanzamiento",
      accent: "con un objetivo claro.",
      description:
        "Una sola página, un mensaje y una acción. Ideal para lanzar, validar o conseguir clientes.",
      delivery: "5 – 8 días",
      price: "S/ 600 – 1,400",
      priceNote: "Según el contenido y las animaciones.",
      features: [
        "Estructura y copy de la página",
        "Formulario conectado a tu correo",
        "Preparada para campañas",
        "Medición de visitas y clics",
      ],
      cta: "Quiero mi página",
    },
    {
      index: "03",
      title: "Presencia completa",
      accent: "para una marca que crece.",
      description:
        "El sitio que responde por tu negocio cuando no estás. Varias secciones, tu historia y tus servicios.",
      delivery: "2 – 3 semanas",
      price: "S/ 900 – 2,400",
      priceNote: "Según el número de secciones.",
      features: [
        "Hasta 6 secciones o páginas",
        "Diseño propio y SEO base",
        "Blog o sección de novedades",
        "Soporte de arranque",
      ],
      cta: "Quiero mi web",
    },
    {
      index: "04",
      title: "Sistema a medida",
      accent: "hecho para tu operación.",
      description:
        "Cuando el Excel ya no alcanza. Diseñamos la herramienta que sigue tu proceso real.",
      delivery: "Desde 4 semanas",
      price: "A medida",
      priceNote: "Propuesta después de la primera llamada.",
      features: [
        "Diagnóstico y alcance por escrito",
        "Entregas por etapas",
        "Conexión con tus herramientas",
        "Acompañamiento el primer mes",
      ],
      cta: "Quiero mi sistema",
    },
  ],
  testimonials: [
    {
      name: "María Fernanda R.",
      role: "Fundadora",
      company: "Casa Luma",
      initials: "MF",
      project: "Presencia web",
      headline: "Confianza",
      quote:
        "Pasamos de recibir consultas por Instagram a tener una web que vende sola. El proceso fue claro, rápido y sin sorpresas.",
      rating: 5,
      image: "/images/testimonios/web-01.jpg",
    },
    {
      name: "Diego Salazar",
      role: "Gerente",
      company: "Costa Norte",
      initials: "DS",
      project: "Página + reservas",
      headline: "Descanso",
      quote:
        "La página y el sistema de reservas nos ordenó todo. Ahora el equipo atiende mejor y en menos tiempo.",
      rating: 5,
      image: "/images/testimonios/web-04.jpg",
    },
    {
      name: "Camila Torres",
      role: "CEO",
      company: "Nube Studio",
      initials: "CT",
      project: "Página de lanzamiento",
      headline: "Claridad",
      quote:
        "Entendieron la marca desde la primera llamada. La web se siente nuestra, no una plantilla.",
      rating: 5,
      image: "/images/testimonios/web-02.jpg",
    },
    {
      name: "Jorge Medina",
      role: "Operaciones",
      company: "Andina Logística",
      initials: "JM",
      project: "Sistema a medida",
      headline: "Orden",
      quote:
        "El panel interno nos ahorra horas cada semana. Lo que antes era Excel ahora corre solo.",
      rating: 5,
      image: "/images/testimonios/web-03.jpg",
    },
  ],
  testimonialStats: [
    { value: "14+", label: "Proyectos entregados" },
    { value: "97%", label: "Satisfacción del cliente" },
    { value: "2–4 sem.", label: "Entrega promedio" },
  ],
  socials: [
    { label: "Instagram", href: "#" },
    { label: "LinkedIn", href: "#" },
    { label: "WhatsApp", href: "#" },
  ],
  promises: {
    badge: "Método",
    index: "02",
    title: "Claro. Directo. A tiempo.",
    subtitle: "Nuestra forma de trabajar.",
    items: [
      { label: "Arranque", value: "48", unit: "h" },
      { label: "Carga", value: "<2", unit: "s" },
      { label: "Móvil", value: "100", unit: "%" },
      { label: "Acompañamiento", value: "30", unit: "días" },
    ],
  },
  process: [
    {
      index: "01",
      range: "Día 1–2",
      title: "Escucha",
      cardTitle: "Entendemos el terreno",
      description:
        "Una llamada para ubicar el negocio, el objetivo y lo que no puede fallar.",
      image: "/images/proceso/descubrimiento.jpg",
    },
    {
      index: "02",
      range: "Semana 1",
      title: "Ruta",
      cardTitle: "Un plan que se puede ejecutar",
      description:
        "Definimos secciones, mensajes y prioridades. Sin humo: un mapa claro.",
      image: "/images/proceso/estrategia.jpg",
    },
    {
      index: "03",
      range: "Semana 1–2",
      title: "Prototipo",
      cardTitle: "Se ve y se prueba antes de construir",
      description:
        "Diseñamos las pantallas clave y las validamos contigo antes de escribir código.",
      image: "/images/proceso/diseno.jpg",
    },
    {
      index: "04",
      range: "Semana 3–4",
      title: "Construcción",
      cardTitle: "Código limpio y medible",
      description:
        "Desarrollamos por etapas, probamos en móvil y dejamos todo listo para crecer.",
      image: "/images/proceso/desarrollo.jpg",
    },
    {
      index: "05",
      range: "Día 30",
      title: "Salida",
      cardTitle: "Lanzamos y te dejamos listo",
      description:
        "Publicamos, medimos y te acompañamos el primer mes.",
      image: "/images/proceso/lanzamiento.jpg",
    },
  ],
  faqDeck: [
    {
      tab: "Inversión",
      tone: "cream",
      theme: "light",
      question: "¿Qué inversión requiere?",
      description:
        "Cada proyecto tiene un rango y un alcance. Antes de empezar te damos un número cerrado y por escrito.",
      bullets: [
        "Catálogo & pedidos: S/ 400 – 1,200",
        "Página de lanzamiento: S/ 600 – 1,400",
        "Presencia completa: S/ 900 – 2,400",
        "Sistema a medida: propuesta tras la llamada",
      ],
      note: "Número cerrado por escrito",
      kind: "quote",
    },
    {
      tab: "Plazos",
      tone: "ink",
      theme: "light",
      question: "¿En cuánto tiempo lo vemos?",
      description:
        "Los plazos dependen del alcance. Trabajamos por etapas para que veas avances desde la primera semana.",
      bullets: [
        "Página de lanzamiento: 5 – 8 días",
        "Presencia completa: 2 – 3 semanas",
        "Sistema a medida: desde 4 semanas",
        "Ajustes finales incluidos",
      ],
      note: "Fecha de entrega acordada",
      kind: "time",
    },
    {
      tab: "Método",
      tone: "grey",
      theme: "light",
      question: "¿Cómo nos organizamos?",
      description:
        "Cinco pasos, trato directo con quien diseña y programa, y tu aprobación en cada etapa.",
      bullets: [
        "Escucha y ruta",
        "Prototipo antes de construir",
        "Construcción por etapas",
        "Salida y acompañamiento",
      ],
      note: "Sin intermediarios",
      kind: "process",
    },
    {
      tab: "Herramientas",
      tone: "cream",
      theme: "light",
      question: "¿Qué herramientas usamos?",
      description:
        "Código propio y el stack que el proyecto pida. Sin plantillas que te encierren.",
      bullets: [
        "React y Next.js",
        "Diseño responsive",
        "SEO técnico",
        "El código y el dominio son tuyos",
      ],
      note: "Stack a medida",
      kind: "stack",
    },
    {
      tab: "Después",
      tone: "ink",
      theme: "dark",
      question: "¿Qué pasa al terminar?",
      description:
        "No desaparecemos. El primer mes va incluido y te dejamos todo documentado para que puedas seguir solo.",
      bullets: [
        "30 días de acompañamiento",
        "Canal directo por WhatsApp",
        "Guía para editar tu web",
        "Métricas desde el primer día",
      ],
      note: "Respuesta en menos de 24 h",
      kind: "support",
    },
    {
      tab: "A tu medida",
      tone: "cream",
      theme: "light",
      question: "¿También hacemos productos?",
      description:
        "Sí. Sistemas, paneles, automatizaciones y apps conectadas a tus herramientas.",
      bullets: [
        "Sistemas a medida",
        "Paneles internos",
        "Automatizaciones con IA",
        "Integraciones",
      ],
      note: "Primer paso: una llamada",
      kind: "custom",
    },
  ],
  ctas: {
    quote: "Hablemos",
    project: "Cuéntanos tu idea",
    explore: "Conoce el método",
  },
} as const;
