export type Choice = {
  id: string;
  label: string;
  next?: string;         // siguiente nodo
  set?: Record<string, string>; // setea variables para el mensaje final
  waDirect?: boolean;    // si true, ya ofrece botón directo a WhatsApp
};

export type Node = {
  id: string;
  title?: string;
  messages: string[];    // mensajes del bot
  choices?: Choice[];    // botones
  input?: {
    key: string;         // variable donde se guarda lo escrito
    placeholder: string;
    buttonLabel: string;
    next: string;
    optional?: boolean;
  };
  end?: boolean;         // si es final, se muestra CTA a WhatsApp
};

export const COMPANY = {
  name: "Cosmopolitan Group",
  phones: [
    "593993491689",
    "593963550438",
  ],
  address: "Av 6 de diciembre e Ignacio Bossano, Quito, Ecuador",
  hours: "Lunes a Viernes: 9:00 - 18:00 | Sábados: 9:00 - 13:00",
  email: "info@cosmopolitangroup.ec",
};

export const FLOW: Record<string, Node> = {
  start: {
    id: "start",
    messages: [
      "Hola, soy el asistente de Cosmopolitan Group.",
      "¿Qué necesitas hoy? Elige una opción y te conecto por WhatsApp con un asesor.",
    ],
    choices: [
      { id: "vehicular", label: "Crédito vehicular", next: "vehicular_1", set: { servicio: "Crédito vehicular" } },
      { id: "semi", label: "Vehículos seminuevos", next: "semi_1", set: { servicio: "Vehículos seminuevos" } },
      { id: "seguros", label: "Seguros", next: "seguros_1", set: { servicio: "Seguros" } },
      { id: "rastreo", label: "Rastreo satelital", next: "rastreo_1", set: { servicio: "Rastreo satelital" } },
      { id: "hipotecario", label: "Crédito hipotecario", next: "hipotecario_1", set: { servicio: "Crédito hipotecario" } },
      { id: "deudas", label: "Consolidación de deudas", next: "deudas_1", set: { servicio: "Consolidación de deudas" } },
      { id: "asesoria", label: "Asesoría financiera", next: "asesoria_1", set: { servicio: "Asesoría financiera" } },
      { id: "cita", label: "Agendar cita", next: "cita_1", set: { servicio: "Agendar cita" } },
    ],
  },

  // ===== CRÉDITO VEHICULAR =====
  vehicular_1: {
    id: "vehicular_1",
    messages: [
      "Crédito vehicular: te ayudamos a acceder al crédito correcto y al vehículo ideal.",
      "Para orientarte rápido, ¿en qué etapa estás?",
    ],
    choices: [
      { id: "tengo_auto", label: "Ya tengo auto visto", next: "vehicular_2", set: { etapa: "Ya tiene auto visto" } },
      { id: "busco_auto", label: "Estoy buscando auto", next: "vehicular_3", set: { etapa: "Buscando auto" } },
      { id: "solo_credito", label: "Solo quiero saber si aplico", next: "vehicular_4", set: { etapa: "Validar si aplica" } },
    ],
  },
  vehicular_2: {
    id: "vehicular_2",
    messages: ["Genial. ¿Cuál es tu presupuesto aproximado?"],
    choices: [
      { id: "p1", label: "Menos de $10.000", next: "vehicular_datos", set: { presupuesto: "<10000" } },
      { id: "p2", label: "$10.000 - $20.000", next: "vehicular_datos", set: { presupuesto: "10000-20000" } },
      { id: "p3", label: "Más de $20.000", next: "vehicular_datos", set: { presupuesto: ">20000" } },
    ],
  },
  vehicular_3: {
    id: "vehicular_3",
    messages: [
      "Perfecto. Tenemos acceso a más de 3.000 vehículos seminuevos según marca, modelo y presupuesto.",
      "¿Qué te interesa más?",
    ],
    choices: [
      { id: "marca_modelo", label: "Buscar por marca/modelo", next: "vehicular_busqueda", set: { busqueda: "Marca/Modelo" } },
      { id: "solo_presu", label: "Buscar por presupuesto", next: "vehicular_2", set: { busqueda: "Presupuesto" } },
      { id: "recom", label: "Que me recomienden", next: "vehicular_recom", set: { busqueda: "Recomendación" } },
    ],
  },
  vehicular_4: {
    id: "vehicular_4",
    messages: [
      "Claro. Evaluamos tu buró de crédito y gestionamos tu crédito ante bancos o cooperativas.",
      "¿Qué ingreso mensual aproximado tienes?",
    ],
    choices: [
      { id: "i1", label: "Menos de $600", next: "vehicular_datos", set: { ingreso: "<600" } },
      { id: "i2", label: "$600 - $1200", next: "vehicular_datos", set: { ingreso: "600-1200" } },
      { id: "i3", label: "Más de $1200", next: "vehicular_datos", set: { ingreso: ">1200" } },
    ],
  },
  vehicular_busqueda: {
    id: "vehicular_busqueda",
    messages: ["Escribe marca y modelo (ej: Kia Sportage 2018)."],
    input: {
      key: "marcaModelo",
      placeholder: "Marca y modelo",
      buttonLabel: "Continuar",
      next: "vehicular_datos",
      optional: true,
    },
  },
  vehicular_recom: {
    id: "vehicular_recom",
    messages: ["¿Para qué lo necesitas principalmente?"],
    choices: [
      { id: "fam", label: "Familiar", next: "vehicular_datos", set: { uso: "Familiar" } },
      { id: "trab", label: "Trabajo/negocio", next: "vehicular_datos", set: { uso: "Trabajo/negocio" } },
      { id: "mix", label: "Ambos", next: "vehicular_datos", set: { uso: "Ambos" } },
    ],
  },
  vehicular_datos: {
    id: "vehicular_datos",
    messages: [
      "Listo. Para pasarte con un asesor, dime tu nombre (opcional) y te abrimos WhatsApp con el mensaje listo.",
    ],
    input: {
      key: "nombre",
      placeholder: "Tu nombre (opcional)",
      buttonLabel: "Ir a WhatsApp",
      next: "end_whatsapp",
      optional: true,
    },
  },

  // ===== VEHÍCULOS SEMINUEVOS =====
  semi_1: {
    id: "semi_1",
    messages: [
      "Vehículos seminuevos: búsqueda y selección según marca, modelo y presupuesto.",
      "¿Cómo quieres buscar?",
    ],
    choices: [
      { id: "presu", label: "Por presupuesto", next: "semi_presu" },
      { id: "marca", label: "Por marca/modelo", next: "semi_marca" },
      { id: "asesor", label: "Que me asesoren", next: "semi_asesor" },
    ],
  },
  semi_presu: {
    id: "semi_presu",
    messages: ["¿Cuál es tu presupuesto aproximado?"],
    choices: [
      { id: "s1", label: "< $10.000", next: "semi_datos", set: { presupuesto: "<10000" } },
      { id: "s2", label: "$10.000 - $20.000", next: "semi_datos", set: { presupuesto: "10000-20000" } },
      { id: "s3", label: "> $20.000", next: "semi_datos", set: { presupuesto: ">20000" } },
    ],
  },
  semi_marca: {
    id: "semi_marca",
    messages: ["Escribe marca y modelo (opcional)."],
    input: {
      key: "marcaModelo",
      placeholder: "Ej: Toyota Corolla 2017",
      buttonLabel: "Continuar",
      next: "semi_datos",
      optional: true,
    },
  },
  semi_asesor: {
    id: "semi_asesor",
    messages: ["¿Qué prioridad tienes?"],
    choices: [
      { id: "economico", label: "Económico", next: "semi_datos", set: { prioridad: "Económico" } },
      { id: "seguro", label: "Seguridad", next: "semi_datos", set: { prioridad: "Seguridad" } },
      { id: "familiar", label: "Familiar", next: "semi_datos", set: { prioridad: "Familiar" } },
      { id: "trabajo", label: "Trabajo/negocio", next: "semi_datos", set: { prioridad: "Trabajo/negocio" } },
    ],
  },
  semi_datos: {
    id: "semi_datos",
    messages: ["Perfecto. Dime tu nombre (opcional) y te conecto por WhatsApp."],
    input: {
      key: "nombre",
      placeholder: "Tu nombre (opcional)",
      buttonLabel: "Ir a WhatsApp",
      next: "end_whatsapp",
      optional: true,
    },
  },

  // ===== SEGUROS =====
  seguros_1: {
    id: "seguros_1",
    messages: [
      "Seguros: vehiculares contra daños y terceros, y seguros de vida con ahorro.",
      "¿Qué quieres cotizar?",
    ],
    choices: [
      { id: "veh", label: "Seguro vehicular", next: "seguros_veh", set: { tipoSeguro: "Vehicular" } },
      { id: "vida", label: "Seguro de vida con ahorro", next: "seguros_vida", set: { tipoSeguro: "Vida con ahorro" } },
      { id: "asesor", label: "No estoy seguro", next: "seguros_datos", set: { tipoSeguro: "Asesoría" } },
    ],
  },
  seguros_veh: {
    id: "seguros_veh",
    messages: ["¿Qué cobertura buscas?"],
    choices: [
      { id: "danos", label: "Daños", next: "seguros_datos", set: { cobertura: "Daños" } },
      { id: "terceros", label: "Terceros", next: "seguros_datos", set: { cobertura: "Terceros" } },
      { id: "ambas", label: "Daños + terceros", next: "seguros_datos", set: { cobertura: "Completa" } },
    ],
  },
  seguros_vida: {
    id: "seguros_vida",
    messages: ["¿Qué te interesa más?"],
    choices: [
      { id: "ahorro", label: "Ahorro", next: "seguros_datos", set: { foco: "Ahorro" } },
      { id: "proteccion", label: "Protección", next: "seguros_datos", set: { foco: "Protección" } },
      { id: "ambos", label: "Ambos", next: "seguros_datos", set: { foco: "Ambos" } },
    ],
  },
  seguros_datos: {
    id: "seguros_datos",
    messages: ["Listo. Si quieres, escribe placa o datos del vehículo (opcional), y te conecto por WhatsApp."],
    input: {
      key: "detalle",
      placeholder: "Placa / año / marca (opcional)",
      buttonLabel: "Ir a WhatsApp",
      next: "end_whatsapp",
      optional: true,
    },
  },

  // ===== RASTREO =====
  rastreo_1: {
    id: "rastreo_1",
    messages: [
      "Rastreo satelital: seguridad y localización de tu vehículo con respaldo especializado.",
      "¿Qué necesitas?",
    ],
    choices: [
      { id: "instalar", label: "Instalar rastreo", next: "rastreo_datos", set: { rastreo: "Instalación" } },
      { id: "info", label: "Solo información", next: "rastreo_datos", set: { rastreo: "Información" } },
      { id: "empresa", label: "Flota/empresa", next: "rastreo_flota", set: { rastreo: "Flota/empresa" } },
    ],
  },
  rastreo_flota: {
    id: "rastreo_flota",
    messages: ["¿Cuántos vehículos tienes en tu flota?"],
    choices: [
      { id: "f1", label: "1-5", next: "rastreo_datos", set: { flota: "1-5" } },
      { id: "f2", label: "6-15", next: "rastreo_datos", set: { flota: "6-15" } },
      { id: "f3", label: "16+", next: "rastreo_datos", set: { flota: "16+" } },
    ],
  },
  rastreo_datos: {
    id: "rastreo_datos",
    messages: ["Perfecto. Escribe tu nombre (opcional) y te paso con un asesor por WhatsApp."],
    input: {
      key: "nombre",
      placeholder: "Tu nombre (opcional)",
      buttonLabel: "Ir a WhatsApp",
      next: "end_whatsapp",
      optional: true,
    },
  },

  // ===== HIPOTECARIO =====
  hipotecario_1: {
    id: "hipotecario_1",
    messages: [
      "Crédito hipotecario: asesoría para compra o construcción de vivienda.",
      "¿Qué necesitas?",
    ],
    choices: [
      { id: "comprar", label: "Comprar vivienda", next: "hipotecario_2", set: { proposito: "Compra" } },
      { id: "construir", label: "Construcción", next: "hipotecario_2", set: { proposito: "Construcción" } },
      { id: "solo_info", label: "Solo información", next: "hipotecario_datos", set: { proposito: "Información" } },
    ],
  },
  hipotecario_2: {
    id: "hipotecario_2",
    messages: ["¿Tienes un rango de presupuesto?"],
    choices: [
      { id: "h1", label: "< $50.000", next: "hipotecario_datos", set: { presupuesto: "<50000" } },
      { id: "h2", label: "$50.000 - $120.000", next: "hipotecario_datos", set: { presupuesto: "50000-120000" } },
      { id: "h3", label: "> $120.000", next: "hipotecario_datos", set: { presupuesto: ">120000" } },
    ],
  },
  hipotecario_datos: {
    id: "hipotecario_datos",
    messages: ["Perfecto. Escribe tu nombre (opcional) y te conecto por WhatsApp."],
    input: {
      key: "nombre",
      placeholder: "Tu nombre (opcional)",
      buttonLabel: "Ir a WhatsApp",
      next: "end_whatsapp",
      optional: true,
    },
  },

  // ===== CONSOLIDACIÓN DE DEUDAS =====
  deudas_1: {
    id: "deudas_1",
    messages: [
      "Consolidación de deudas: unificamos tus deudas en una sola cuota y buscamos mejores tasas y plazos.",
      "¿Cuántas deudas quieres unificar?",
    ],
    choices: [
      { id: "d1", label: "1-2", next: "deudas_2", set: { deudas: "1-2" } },
      { id: "d2", label: "3-5", next: "deudas_2", set: { deudas: "3-5" } },
      { id: "d3", label: "6+", next: "deudas_2", set: { deudas: "6+" } },
    ],
  },
  deudas_2: {
    id: "deudas_2",
    messages: ["¿Qué objetivo principal tienes?"],
    choices: [
      { id: "cuota", label: "Bajar la cuota", next: "deudas_datos", set: { objetivo: "Bajar cuota" } },
      { id: "ordenar", label: "Ordenar historial", next: "deudas_datos", set: { objetivo: "Ordenar historial" } },
      { id: "tasa", label: "Mejorar tasa/plazo", next: "deudas_datos", set: { objetivo: "Mejor tasa/plazo" } },
    ],
  },
  deudas_datos: {
    id: "deudas_datos",
    messages: ["Listo. Escribe tu nombre (opcional) y te conecto por WhatsApp."],
    input: {
      key: "nombre",
      placeholder: "Tu nombre (opcional)",
      buttonLabel: "Ir a WhatsApp",
      next: "end_whatsapp",
      optional: true,
    },
  },

  // ===== ASESORÍA FINANCIERA =====
  asesoria_1: {
    id: "asesoria_1",
    messages: [
      "Asesoría financiera: evaluamos tu buró de crédito, mejoramos tu perfil y gestionamos el crédito con bancos o cooperativas.",
      "¿Qué te interesa?",
    ],
    choices: [
      { id: "evaluacion", label: "Evaluación de buró", next: "asesoria_datos", set: { asesoria: "Evaluación de buró" } },
      { id: "mejorar", label: "Mejorar perfil", next: "asesoria_datos", set: { asesoria: "Mejorar perfil" } },
      { id: "gestion", label: "Gestión con bancos/coops", next: "asesoria_datos", set: { asesoria: "Gestión" } },
    ],
  },
  asesoria_datos: {
    id: "asesoria_datos",
    messages: ["Perfecto. Escribe tu nombre (opcional) y te conecto por WhatsApp."],
    input: {
      key: "nombre",
      placeholder: "Tu nombre (opcional)",
      buttonLabel: "Ir a WhatsApp",
      next: "end_whatsapp",
      optional: true,
    },
  },

  // ===== CITA / CONTACTO =====
  cita_1: {
    id: "cita_1",
    messages: [
      "Podemos agendar una cita en oficina o coordinar por WhatsApp antes de tu visita.",
      `Dirección: ${COMPANY.address}`,
      `Horario: ${COMPANY.hours}`,
      "¿Qué prefieres?",
    ],
    choices: [
      { id: "whats", label: "Coordinar por WhatsApp", next: "end_whatsapp", set: { cita: "Coordinar por WhatsApp" }, waDirect: true },
      { id: "visita", label: "Visitar oficina", next: "cita_2", set: { cita: "Visita oficina" } },
    ],
  },
  cita_2: {
    id: "cita_2",
    messages: ["¿Para qué servicio sería tu cita?"],
    choices: [
      { id: "cv", label: "Crédito vehicular", next: "end_whatsapp", set: { servicio: "Crédito vehicular", cita: "Visita oficina" } },
      { id: "ch", label: "Crédito hipotecario", next: "end_whatsapp", set: { servicio: "Crédito hipotecario", cita: "Visita oficina" } },
      { id: "cd", label: "Consolidación de deudas", next: "end_whatsapp", set: { servicio: "Consolidación de deudas", cita: "Visita oficina" } },
      { id: "seg", label: "Seguros", next: "end_whatsapp", set: { servicio: "Seguros", cita: "Visita oficina" } },
      { id: "rast", label: "Rastreo satelital", next: "end_whatsapp", set: { servicio: "Rastreo satelital", cita: "Visita oficina" } },
      { id: "semi2", label: "Vehículos seminuevos", next: "end_whatsapp", set: { servicio: "Vehículos seminuevos", cita: "Visita oficina" } },
    ],
  },

  // ===== END =====
  end_whatsapp: {
    id: "end_whatsapp",
    messages: [
      "Listo. Te abro WhatsApp con un mensaje preparado para que un asesor te atienda de inmediato.",
      "Si quieres, también puedes pedir una cita antes de tu visita.",
    ],
    end: true,
  },
};
