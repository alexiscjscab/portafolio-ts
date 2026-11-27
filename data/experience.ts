export interface ExperienceEntry {
  organization: string;
  role: string;
  context: string;
  summary: string;
  contributions: string[];
  period?: string;
}

export const experience: ExperienceEntry[] = [
  {
    organization: "Banco Galicia",
    role: "Software Developer",
    context: "Proyectos empresariales a través de consultora",
    summary:
      "Desarrollo de soluciones empresariales para el sector bancario, colaborando en componentes frontend y backend y en su integración de extremo a extremo.",
    contributions: [
      "Frontend: desarrollo con React y TypeScript en arquitecturas de Micro Frontends, incluida la integración entre módulos.",
      "Backend: desarrollo de funcionalidades y servicios con .NET/ASP.NET Core y Node.js/NestJS, con acceso a SQL Server mediante consultas y stored procedures.",
      "Procesamiento batch: desarrollo de aplicaciones de consola para leer archivos, persistir datos y ejecutar reglas o motores de negocio.",
      "Integración: consulta de resultados desde el backend y conexión con los Micro Frontends mediante BFF.",
      "Calidad: desarrollo de pruebas unitarias para validar funcionalidades y lógica de proceso.",
      "Entrega y operación: preparación y orquestación de jobs en Control-M y participación en despliegues.",
    ],
  },
];
