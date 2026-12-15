import { Persona } from "./theme";

export interface PersonaConfig {
  id: Persona;
  primaryCta: { label: string; href: string };
  sectionOrder: string[];
  emphasis: string;
}

export const personas: Record<Persona, PersonaConfig> = {
  recruiter: {
    id: "recruiter",
    primaryCta: { label: "View Resume", href: "https://drive.google.com/file/d/1C0AXZjoedxjKL8jWuqTtMwphozU3iiW0/view?usp=sharing" },
    sectionOrder: ["hero", "about", "journey", "work", "skills", "services", "contact"],
    emphasis: "Resume, roles and impact",
  },
  developer: {
    id: "developer",
    primaryCta: { label: "Explore GitHub", href: "https://github.com/Chandan-14r" },
    sectionOrder: ["hero", "work", "skills", "services", "journey", "about", "contact"],
    emphasis: "Projects, stack and GitHub",
  },
  explorer: {
    id: "explorer",
    primaryCta: { label: "Explore Work", href: "#work" },
    sectionOrder: ["hero", "services", "work", "skills", "journey", "about", "contact"],
    emphasis: "The full story",
  },
};
