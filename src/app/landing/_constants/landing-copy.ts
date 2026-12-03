import type {
  LandingField,
  LandingIconItem,
  LandingItem,
  LandingQuestion,
} from "~/app/landing/_types/landing-copy";

// UI copy is Spanish (Argentina, voseo). Every claim must match what the
// Intervenia app does today: see PRODUCT.md before adding or changing one.

export const META = {
  title: "Intervenia — Registro de intervenciones anestésicas",
  description:
    "Intervenia reemplaza planillas y formularios sueltos: cada intervención anestésica queda completa, nomenclada y auditada, desde el celular o la computadora.",
  ogAlt: "Intervenia: cada intervención, registrada como corresponde.",
};

export const NAV = {
  label: "Principal",
  menu: "Menú",
  menuLabel: "Secciones",
  skipLink: "Saltar al contenido",
  home: "Intervenia, inicio",
  links: [
    { href: "#producto", label: "Producto" },

    { href: "#como-empezar", label: "Cómo empezar" },
    { href: "#seguridad", label: "Seguridad" },
    { href: "#preguntas", label: "Preguntas" },
  ],
  login: "Ingresar",
  cta: "Solicitar demo",
  ctaShort: "Pedir demo",
};

export const HERO = {
  title: "Cada intervención, registrada",
  titleAccent: "como corresponde.",
  lead: "El registro digital de intervenciones para servicios de anestesia. Tu equipo carga cada caso en un formulario que se guarda solo; el servicio obtiene registros completos, nomenclados y auditados.",
  primary: "Solicitar demo",
  secondary: "Ver el producto",
  note: "Sin instalaciones: funciona en el navegador del celular y de la computadora.",
};

export const PREVIEW: {
  label: string;
  title: string;
  saved: string;
  stepOf: string;
  steps: string[];
  fields: LandingField[];
  procedure: { label: string; typed: string; match: string; tag: string };
  submit: string;
  pause: string;
  play: string;
} = {
  label:
    "Ilustración del formulario de Intervenia: una intervención en carga, con autoguardado y el procedimiento encontrado en el nomenclador.",
  title: "Nueva intervención",
  saved: "Guardado",
  stepOf: "Paso 2 de 4",
  steps: ["Paciente", "Intervención", "Profesionales", "Confirmación"],
  fields: [
    { label: "Sector", value: "Quirófano Central" },
    { label: "Situación", value: "Programada" },
    { label: "Tipo de anestesia", value: "General" },
  ],
  procedure: {
    label: "Procedimiento",
    typed: "colecistectomia vlp",
    match: "Colecistectomía convencional - VLP",
    tag: "Nomenclado",
  },
  submit: "Enviar intervención",
  pause: "Pausar animación",
  play: "Reanudar animación",
};

export const PROOF: {
  title: string;
  lead: string;
  quote: string;
  quoteSource: string;
  items: string[];
} = {
  title: "Diseñado con los médicos que lo usan.",
  lead: "Intervenia nació para reemplazar el formulario con el que el servicio de anestesia de un hospital público registraba su actividad.",
  quote: "Lo que no se mide, no se puede mejorar ni defender.",
  quoteSource: "Manual de documentación de ese servicio",
  items: [
    "Respeta el orden de carga que el servicio definió.",
    "El nomenclador parte de sus propios listados de procedimientos.",
  ],
};

export const AUDIT_PREVIEW = {
  label:
    "Ilustración del historial de una intervención enviada: quién la creó, la asignó, la editó y la envió, y a qué hora.",
  title: "Historial",
  status: "Enviada",
  entries: [
    { who: "Administrador", what: "Creó el borrador", when: "08:40" },
    { who: "Administrador", what: "Asignó el borrador", when: "08:41" },
    { who: "Médico", what: "Editó el borrador", when: "11:32" },
    { who: "Médico", what: "Envió la intervención", when: "11:40" },
  ],
};

export const LIST_PREVIEW = {
  label:
    "Ilustración de la lista de intervenciones filtrada por sector: búsqueda por paciente o DNI, pestañas de estado y procedimientos nomenclados.",
  title: "Intervenciones",
  search: "Buscar por paciente o DNI",
  filter: "Sector: Gastroenterología",
  tabs: ["Todas", "Borradores", "Enviadas"],
  rows: [
    { procedure: "VEDA", anesthesia: "Sedación", status: "Enviada" },
    { procedure: "VCFC", anesthesia: "Sedación", status: "Enviada" },
    { procedure: "ERCP", anesthesia: "General", status: "Borrador" },
  ],
};

export const PROBLEM: { title: string; lead: string; items: LandingItem[] } = {
  title: "Anotar no es lo mismo que registrar.",
  lead: "Formularios genéricos, planillas y papel alcanzan para anotar. No alcanzan para respaldar el trabajo de un servicio.",
  items: [
    {
      title: "Cada uno escribe distinto.",
      body: "«Cesárea» y «Cesarea», «VEDA» y «Veda»: el mismo procedimiento aparece escrito de varias formas y no hay forma de contar cuántos se hicieron.",
    },
    {
      title: "Nada queda cerrado.",
      body: "Un registro se edita después y nadie sabe quién lo cambió ni cuándo.",
    },
    {
      title: "La documentación se dispersa.",
      body: "La ficha anestésica y el consentimiento quedan en otro lado, si es que quedan.",
    },
    {
      title: "Nadie coordina la carga.",
      body: "No hay forma de asignar una intervención pendiente ni de avisarle a quien tiene que completarla.",
    },
  ],
};

export const FEATURES: {
  title: string;
  lead: string;
  groups: {
    title: string;
    lead: string;
    items: LandingIconItem[];
    /** Shows the audit-history mock beside the group. */
    showsAudit?: boolean;
  }[];
} = {
  title: "Del procedimiento al registro cerrado.",
  lead: "Cargar, cerrar y coordinar: lo que un formulario necesita para convertirse en un registro.",
  groups: [
    {
      title: "Cargar entre procedimientos",
      lead: "En el minuto que queda libre, sin perder lo escrito.",
      items: [
        {
          icon: "clipboard",
          title: "Un formulario en orden clínico",
          body: "Paciente, intervención y profesionales, en el orden que el servicio definió con sus médicos. Antes de enviar, una confirmación repasa los campos críticos.",
        },
        {
          icon: "cloud",
          title: "Se guarda solo",
          body: "Autoguardado mientras escribís y borradores para retomar después. Si intentás salir con cambios sin guardar, Intervenia te avisa.",
        },
        {
          icon: "tag",
          title: "Procedimientos nomenclados",
          body: "Buscás el procedimiento como lo llamás y queda registrada la práctica del nomenclador: cirugía general, cardiovascular, traumatología, ginecología y obstetricia, urología, neurocirugía y más.",
        },
        {
          icon: "smartphone",
          title: "En el celular o en la computadora",
          body: "Se carga en el teléfono al terminar un procedimiento o en la computadora del hospital.",
        },
      ],
    },
    {
      title: "Cerrar un registro confiable",
      lead: "Lo que se envió es lo que consta.",
      items: [
        {
          icon: "paperclip",
          title: "Documentación adjunta",
          body: "La ficha anestésica y el consentimiento informado viajan con la intervención, como fotos tomadas desde el celular.",
        },
        {
          icon: "lock",
          title: "Registros que no se reescriben",
          body: "Una intervención enviada queda cerrada: nadie puede modificarla después.",
        },
      ],
    },
    {
      title: "Coordinar al equipo",
      showsAudit: true,
      lead: "Cada intervención tiene un responsable y una historia.",
      items: [
        {
          icon: "bell",
          title: "Asignación y avisos",
          body: "Los administradores cargan borradores y se los asignan a un médico, que recibe el aviso dentro de Intervenia.",
        },
        {
          icon: "history",
          title: "Historial de auditoría",
          body: "Quién creó, editó, asignó o envió cada intervención, y cuándo, siempre a la vista.",
        },
      ],
    },
  ],
};

export const PILLARS: {
  title: string;
  items: LandingIconItem[];
} = {
  title: "Lo que un buen registro le da al servicio.",
  items: [
    {
      icon: "scale",
      title: "Respaldo médico-legal",
      body: "Constancia de quién fue el anestesiólogo responsable, qué procedimiento se hizo y a qué paciente.",
    },
    {
      icon: "list-filter",
      title: "Gestión basada en evidencia",
      body: "Cada intervención queda en datos estructurados: buscás por paciente o DNI y filtrás por sector, procedimiento, anestesia o ASA.",
    },
    {
      icon: "activity",
      title: "Continuidad del seguimiento",
      body: "Ante una complicación o una consulta posterior, los datos de la intervención están a mano.",
    },
    {
      icon: "layers",
      title: "Información estandarizada",
      body: "Un lenguaje común: no importa quién cargue, todo se registra siempre igual.",
    },
  ],
};

export const STEPS: { title: string; items: LandingItem[] } = {
  title: "En marcha en cuatro pasos.",
  items: [
    {
      title: "Pedí una demo",
      body: "Una reunión con quienes hacemos Intervenia, pensada para tu servicio.",
    },
    {
      title: "Damos de alta tu institución",
      body: "Creamos tu organización e invitamos a sus administradores.",
    },
    {
      title: "Sumás a tu equipo",
      body: "Los administradores invitan a los médicos por email; cada uno crea su contraseña o entra con Google.",
    },
    {
      title: "Empiezan a registrar",
      body: "Desde el primer día, con el acompañamiento del equipo de Intervenia.",
    },
  ],
};

export const SECURITY: {
  title: string;
  lead: string;
  items: LandingItem[];
} = {
  title: "Datos clínicos, tratados como tales.",
  lead: "Quién entra, qué ve cada uno y dónde quedan los adjuntos.",
  items: [
    {
      title: "Solo por invitación",
      body: "Nadie se registra por su cuenta: cada usuario entra porque su institución lo invitó.",
    },
    {
      title: "Permisos por rol",
      body: "Cada médico ve sus intervenciones y las que le asignaron. Cada administrador ve las de su institución, invita a los médicos y les asigna borradores.",
    },
    {
      title: "Adjuntos privados",
      body: "La ficha y el consentimiento se guardan en almacenamiento privado y solo se abren con enlaces que vencen a los 15 minutos. Las fotos pierden sus metadatos (ubicación, dispositivo) antes de subirse.",
    },
    {
      title: "Accesos que se pueden pausar",
      body: "Un administrador puede deshabilitar a un médico sin perder ninguno de sus registros.",
    },
  ],
};

export const DEMO = {
  title: "Que cada intervención",
  titleAccent: "cuente.",
  loginPrompt: "¿Ya usás Intervenia?",
  login: "Ingresar",
  lead: "La demo es una reunión con quienes hacemos Intervenia: te mostramos el producto y cómo resolvería el registro de tu servicio. Contanos sobre tu institución y te respondemos en pocas horas; no hace falta preparar nada.",
  errors: {
    required: "Completá este campo.",
    email: "Revisá el email: le falta la @ o el dominio.",
    role: "Elegí tu rol.",
  },
  fields: {
    name: "Nombre y apellido",
    email: "Email de trabajo",
    emailHint: "Preferentemente el de tu institución.",
    institution: "Institución",
    role: "Tu rol",
    message: "¿Qué te gustaría resolver? (opcional)",
  },
  roles: [
    "Jefatura de servicio",
    "Médico/a anestesiólogo/a",
    "Dirección o gestión",
    "Administración",
    "Otro",
  ],
  rolePlaceholder: "Elegí una opción",
  cta: "Solicitar demo",
  sending: "Enviando…",
  note: "Usamos estos datos solo para responderte.",
  successTitle: "¡Gracias! Recibimos tu pedido.",
  success: "Te escribimos a {email} en pocas horas para coordinar la reunión.",

  edit: "Corregir mis datos",
  resend: "Enviar corrección",
  resendNote:
    "Ya recibimos tu pedido: si corregís algo, usamos lo último que envíes.",
  failed:
    "No pudimos enviar el pedido. Tus datos siguen en el formulario: probá de nuevo en un momento.",
  failedWithEmail:
    "No pudimos enviar el pedido. Tus datos siguen en el formulario; probá de nuevo o escribinos a",
};

export const FAQ: { title: string; items: LandingQuestion[] } = {
  title: "Preguntas frecuentes",
  items: [
    {
      question: "¿Para quién es Intervenia?",
      answer:
        "Para servicios de anestesia de hospitales y clínicas que necesitan registrar cada intervención de forma completa y ordenada: médicos que cargan y administradores que coordinan.",
    },
    {
      question: "¿Hay que instalar algo?",
      answer:
        "No. Intervenia funciona en el navegador, en el celular y en la computadora. En el celular podés agregar un acceso directo a la pantalla de inicio.",
    },
    {
      question: "¿Qué pasa si me interrumpen mientras cargo?",
      answer:
        "No se pierde nada: el formulario se guarda solo mientras lo completás y queda como borrador hasta que lo envíes.",
    },
    {
      question: "¿Sirve para anestesias fuera del quirófano?",
      answer:
        "Sí. Además del quirófano, contempla sectores como hemodinamia, diagnóstico por imágenes, gastroenterología, preparto, guardia y tratamiento del dolor, y el nomenclador incluye endoscopías, estudios bajo anestesia y analgesia del parto.",
    },
    {
      question: "¿Qué datos se registran de cada intervención?",
      answer:
        "Del paciente, su identificación y estado físico ASA. De la intervención, sector, servicio quirúrgico, situación, procedimiento, tipo de anestesia, fecha y horario, origen y destino del paciente, si se realizó o se suspendió (y por qué), observaciones, ficha anestésica y consentimiento. Y los profesionales intervinientes.",
    },
    {
      question: "¿Puedo sacar estadísticas?",
      answer:
        "Todavía no genera reportes ni exportaciones automáticas. Lo que sí tenés es la lista de intervenciones con sus filtros y el historial de cada una: en la demo te mostramos las dos.",
    },
    {
      question: "¿Dónde se guardan los datos?",
      answer:
        "La ficha y el consentimiento van a un almacenamiento privado de Google Cloud; el resto, a la base de datos de Intervenia. Acceden los usuarios de tu institución y, para el soporte, el equipo de Intervenia.",
    },
    {
      question: "¿De quién son los datos?",
      answer:
        "De tu institución. Se guardan en los servidores de Intervenia y podés pedir una copia completa en cualquier momento. Si dejás Intervenia, te entregamos una copia; después, la institución y todos sus datos se eliminan dentro del año.",
    },
    {
      question: "¿Cuánto cuesta?",
      answer:
        "Depende del tamaño de tu servicio. Pedí una demo y te enviamos una propuesta a medida.",
    },
  ],
};

export const FOOTER = {
  tagline: "Registro de intervenciones anestésicas.",
  contact: "Contacto",
  rights: "Todos los derechos reservados.",
  navLabel: "Pie de página",
};
