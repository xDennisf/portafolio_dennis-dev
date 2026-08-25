export interface SkillItem {
  name: string;
  level: number; // 0 - 100
}

export const SKILLS_DATA: SkillItem[] = [
  { name: 'REACT & TYPESCRIPT', level: 95 },
  { name: 'JAVASCRIPT (ES6+)', level: 95 },
  { name: 'TAILWIND CSS & CSS3', level: 90 },
  { name: 'NEXT.JS & SPA', level: 88 },
  { name: 'NODE.JS & EXPRESS', level: 85 },
  { name: 'POSTGRESQL & SQL', level: 85 },
  { name: 'REST APIS & BACKEND', level: 90 },
  { name: 'GIT & GITHUB', level: 90 },
  { name: 'FIGMA & UI/UX DESIGN', level: 88 },
  { name: 'DOCKER & CI/CD', level: 80 },
];

export const TRAITS = [
  'Creativo',
  'Riguroso',
  'Autónomo',
  'Dinámico',
  'Trabajo en equipo',
];
