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

export const projects: Project[] = [];
