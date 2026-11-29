export interface Project {
  name: string;
  description: string;
  image?: string;
  technologies: string[];
  highlights: string[];
  githubUrl?: string;
  demoUrl?: string;
  detailsUrl?: string;
}

export const projects: Project[] = [
  {
    name: "Utilia",
    description:
      "Herramienta web full-stack para convertir imágenes entre formatos y unir varias imágenes en un PDF, con un flujo simple y claro.",
    image: "/utilia-app.png",
    technologies: ["Next.js", "NestJS"],
    highlights: [
      "Convierte imágenes entre PNG, JPEG, WebP, TIFF, GIF estático y AVIF.",
      "Combina hasta 10 imágenes en un PDF y permite ajustar su tamaño, orientación, calidad y márgenes.",
    ],
    demoUrl: "https://utilia-app.vercel.app/",
  },
];
