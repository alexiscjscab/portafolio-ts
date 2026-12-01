export interface Project {
  name: string;
  description: string;
  image?: string;
  images?: { src: string; alt: string }[];
  technologies: string[];
  highlights: string[];
  featureGroups?: { title: string; items: string[] }[];
  repositories?: { label: string; url: string }[];
  githubUrl?: string;
  demoUrl?: string;
  detailsUrl?: string;
}

export const projects: Project[] = [
  {
    name: "ARKLONE MUSIC",
    description:
      "Reúne una biblioteca de audio local y contenido de Spotify en una misma interfaz, con motores de reproducción separados para cada fuente.",
    demoUrl: "https://arklone-music.vercel.app/",
    repositories: [
      {
        label: "GitHub",
        url: "https://github.com/alexiscjscab/arklone-music",
      },
    ],
    images: [
      {
        src: "/arkalone-music-00.png",
        alt: "Inicio de ARKLONE MUSIC con accesos a la biblioteca local, música local y Spotify, y el reproductor persistente.",
      },
      {
        src: "/arkalone-music-01.png",
        alt: "Biblioteca que reúne canciones locales y colecciones de Spotify con filtros y búsqueda.",
      },
      {
        src: "/arkalone-music-02.png",
        alt: "Biblioteca local con búsqueda, orden y opción para importar archivos de audio.",
      },
      {
        src: "/arkalone-music-03.png",
        alt: "Sección de Spotify con búsqueda del catálogo y aviso sobre requisitos de acceso y Spotify Premium.",
      },
    ],
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "React Router",
      "Zustand",
      "styled-components",
      "Lucide React",
      "HTMLAudioElement",
      "File API",
      "IndexedDB",
      "Web Audio API",
      "Spotify Web API",
      "Spotify Web Playback SDK",
      "music-metadata",
      "Vitest",
      "React Testing Library",
    ],
    highlights: [
      "Versión 0.1.0: primera versión desplegada.",
      "No es una aplicación oficial ni certificada por Spotify.",
    ],
    featureGroups: [
      {
        title: "Audio local",
        items: [
          "Importa y reproduce archivos de audio; lee metadatos y portadas cuando están disponibles.",
          "Guarda archivos, metadatos y playlists locales en IndexedDB del navegador, sin subirlos a un servidor.",
          "Incluye búsqueda y un visualizador con Web Audio API cuando el navegador lo permite.",
        ],
      },
      {
        title: "Spotify",
        items: [
          "Conecta mediante OAuth 2.0 Authorization Code + PKCE y permite buscar y explorar playlists, álbumes, artistas y canciones guardadas.",
          "La reproducción usa Spotify Web Playback SDK, requiere Spotify Premium y puede depender del modo de acceso y de los usuarios habilitados en la aplicación de Spotify.",
        ],
      },
      {
        title: "Arquitectura, alcance y pruebas",
        items: [
          "Los motores local y Spotify comparten una interfaz de reproducción, pero mantienen sus capacidades separadas; el coordinador pausa la fuente activa antes de iniciar la otra.",
          "Es una aplicación sin backend: no ofrece cuentas propias, sincronización en la nube ni historial persistente. El visualizador de Spotify es una animación, no un análisis del audio transmitido.",
          "La suite automatizada de Vitest es pequeña y cubre la pantalla de configuración; los flujos principales requieren validación manual.",
        ],
      },
    ],
  },
  {
    name: "Utilia",
    description:
      "Herramienta web full-stack para convertir imágenes entre formatos y unir varias imágenes en un PDF, con un flujo simple y claro.",
    image: "/utilia-app.png",
    repositories: [
      {
        label: "Backend",
        url: "https://github.com/alexiscjscab/back-converter",
      },
      {
        label: "Frontend",
        url: "https://github.com/alexiscjscab/front-converter",
      },
    ],
    technologies: ["Next.js", "NestJS"],
    highlights: [
      "Convierte imágenes entre PNG, JPEG, WebP, TIFF, GIF estático y AVIF.",
      "Combina hasta 10 imágenes en un PDF y permite ajustar su tamaño, orientación, calidad y márgenes.",
    ],
    demoUrl: "https://utilia-app.vercel.app/",
  },
  {
    name: "Sistema de turnos para peluquería",
    demoUrl: "https://turnos-peluqueria-front.vercel.app/",
    repositories: [
      {
        label: "Backend",
        url: "https://github.com/alexiscjscab/turnos-peluqueria-api",
      },
      {
        label: "Frontend",
        url: "https://github.com/alexiscjscab/turnos-peluqueria-front",
      },
    ],
    description:
      "Sistema que centraliza la consulta de servicios, la disponibilidad y la organización de la agenda de una peluquería. Permite reservar sin crear una cuenta y facilita al personal la gestión diaria del local.",
    images: [
      {
        src: "/turnos-peluqueria-01.png",
        alt: "Formulario público para elegir servicio, profesional y horario, y reservar un turno.",
      },
      {
        src: "/turnos-peluqueria-02.png",
        alt: "Agenda del personal con consulta y actualización del estado de los turnos.",
      },
      {
        src: "/turnos-peluqueria-03.png",
        alt: "Panel de gestión de servicios, cuentas de peluqueros, horarios y bloqueos.",
      },
    ],
    technologies: [
      "ASP.NET Core .NET 10",
      "Entity Framework Core",
      "SQL Server",
      "JWT",
      "Swagger",
      "Next.js",
      "React",
      "TypeScript",
      "Docker",
      "Azure SQL",
      "Render",
    ],
    highlights: [],
    featureGroups: [
      {
        title: "Para clientes",
        items: [
          "Consulta los servicios, elige un peluquero o «Cualquiera disponible» y revisa los horarios libres antes de reservar, sin crear una cuenta.",
          "El backend valida la disponibilidad y la reserva para evitar cruces, e informa si se pudo enviar el email de confirmación.",
        ],
      },
      {
        title: "Para el dueño",
        items: [
          "Administra los servicios y crea o desactiva cuentas de peluqueros.",
          "Gestiona horarios y bloqueos, consulta los turnos y actualiza su estado según las reglas de la API.",
        ],
      },
      {
        title: "Para peluqueros",
        items: [
          "Inicia sesión con autenticación JWT, consulta su propia agenda y administra su disponibilidad.",
          "Puede consultar los turnos y actualizar su estado de acuerdo con las reglas de la API.",
        ],
      },
      {
        title: "Implementación y despliegue",
        items: [
          "API REST contenerizada con Docker, desarrollada en ASP.NET Core .NET 10 y organizada en capas API, Application e Infrastructure, con Entity Framework Core y SQL Server. Aplica las migraciones pendientes al iniciar y documenta los endpoints con Swagger.",
          "Frontend independiente en Next.js, React y TypeScript, que consume los endpoints documentados. La API está desplegada en Render y conectada a Azure SQL.",
          "El plan gratuito de Render puede suspender la API por inactividad; la primera petición podría demorar mientras el servicio vuelve a iniciar.",
        ],
      },
    ],
  },
];
