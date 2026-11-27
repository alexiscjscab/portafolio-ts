export interface SkillGroup {
  title: string;
  description: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    description: "Interfaces y experiencias web",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "HTML",
      "CSS",
      "Module Federation",
    ],
  },
  {
    title: "Backend",
    description: "Servicios y desarrollo de aplicaciones",
    skills: ["Node.js", "NestJS", ".NET", "ASP.NET Core"],
  },
  {
    title: "Bases de datos",
    description: "Persistencia y consultas",
    skills: ["SQL Server", "SQL", "Stored Procedures"],
  },
  {
    title: "Arquitectura",
    description: "Sistemas modulares e integración",
    skills: ["Micro Frontends", "Backend for Frontend (BFF)", "Integración de servicios"],
  },
  {
    title: "Herramientas",
    description: "Flujo de desarrollo y calidad",
    skills: [
      "Git",
      "Jenkins",
      "SonarQube",
      "Veracode",
      "Control-M",
      "Visual Studio",
      "GitHub Copilot",
    ],
  },
  {
    title: "Calidad",
    description: "Validación de funcionalidades",
    skills: ["Pruebas unitarias"],
  },
  {
    title: "Forma de trabajo",
    description: "Colaboración y mejora continua",
    skills: ["Scrum", "Trabajo colaborativo", "Resolución de problemas"],
  },
  {
    title: "En aprendizaje",
    description: "Explorando desarrollo de videojuegos",
    skills: ["Unity", "C#"],
  },
];
