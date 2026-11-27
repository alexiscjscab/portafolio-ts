export const copy = {
  navigation: [
    { id: "inicio", label: "Inicio" },
    { id: "sobre-mi", label: "Sobre mí" },
    { id: "experiencia", label: "Experiencia" },
    { id: "habilidades", label: "Habilidades" },
    { id: "proyectos", label: "Proyectos" },
    { id: "contacto", label: "Contacto" },
  ],
  hero: {
    eyebrow: "Software Developer · Córdoba, Argentina",
    titleLead: "Construyo",
    titleAccent: "software",
    titleTail: "con propósito.",
    description:
      "Me interesa convertir problemas reales en soluciones digitales claras, trabajar en equipo y seguir aprendiendo en cada desafío.",
    experienceAction: "Conocer mi experiencia",
    skillsAction: "Ver mis habilidades",
    contactAction: "Contactarme",
    cvAction: "CV en preparación",
    cvUnavailable: "El archivo del CV todavía no está configurado.",
    scrollLabel: "Deslizá para explorar",
  },
  about: {
    eyebrow: "Perfil profesional",
    title: "Desarrollo de software con visión integral.",
    description:
      "Desarrollador de software con experiencia en proyectos empresariales del sector financiero, enfocado en crear y evolucionar soluciones confiables.",
    paragraphs: [
      "Participé en proyectos para Banco Galicia, a través de una consultora, contribuyendo al desarrollo y evolución de aplicaciones empresariales.",
      "Trabajé tanto en frontend —con React, TypeScript y Micro Frontends— como en backend con .NET/ASP.NET Core y Node.js/NestJS. También desarrollé procesos batch de consola que leían archivos, persistían datos en SQL Server y ejecutaban reglas o motores de negocio; sus resultados se consultaban desde el backend y se integraban mediante BFF con los Micro Frontends.",
      "El trabajo incluyó pruebas unitarias, preparación y orquestación de jobs en Control-M, y participación en despliegues. Fuera del ámbito laboral, actualmente estoy aprendiendo programación de videojuegos con Unity y C#.",
    ],
    cards: [
      {
        number: "01",
        title: "Enfoque integral",
        text: "Experiencia conectando procesos batch, datos, servicios backend, BFF y Micro Frontends.",
      },
      {
        number: "02",
        title: "Aprendizaje continuo",
        text: "Actualmente exploro el desarrollo de videojuegos con Unity y C#.",
      },
    ],
  },
  experience: {
    eyebrow: "Trayectoria",
    title: "Experiencia profesional",
    description:
      "Participación en proyectos de software empresariales, con foco en colaboración y evolución continua.",
    entryLabel: "Experiencia",
    contributionsLabel: "Responsabilidades y alcance",
  },
  skills: {
    eyebrow: "Stack & herramientas",
    title: "Tecnologías para construir.",
    description:
      "Herramientas y prácticas de mi experiencia profesional, junto con tecnologías que estoy explorando.",
  },
  projects: {
    eyebrow: "Laboratorio personal",
    title: "Lo próximo está en construcción.",
    description:
      "Estoy trabajando en nuevos proyectos personales. Cuando estén listos para compartir, vas a encontrarlos acá.",
    emptyLabel: "Próximamente",
    emptyTitle: "Nuevas ideas, en proceso.",
    emptyDescription:
      "Este espacio crecerá con desarrollos propios, sus tecnologías, aprendizajes y demos.",
    stackLabel: "Nuevos desarrollos",
  },
  contact: {
    eyebrow: "Hablemos",
    title: "Las buenas ideas empiezan con una conversación.",
    description:
      "Estoy abierto a conectar y conversar sobre oportunidades laborales, desarrollo de software y proyectos tecnológicos.",
    emailLabel: "Email",
    linkedInLabel: "LinkedIn",
    githubLabel: "GitHub",
    cvLabel: "Currículum PDF",
    unavailable:
      "Los datos de contacto y el CV se activarán al completar la configuración personal.",
    action: "Conectar",
  },
  footer: {
    homeLabel: "Alexis Beas, inicio",
    backToTop: "Volver al inicio",
    tagline: "Diseñado y desarrollado con curiosidad.",
  },
} as const;
