export interface SkillItem {
  name: string;
  level: number; // 0 - 100
}

export interface SkillCategory {
  category: string;
  skills: SkillItem[];
}

export const SKILLS_DATA: SkillItem[] = [
  { name: 'REACT & TYPESCRIPT', level: 95 },
  { name: 'TAILWIND & CSS3', level: 90 },
  { name: 'JAVASCRIPT (ES6+)', level: 95 },
  { name: 'UI / UX DESIGN', level: 85 },
  { name: 'NODE.JS & APIS', level: 85 },
  { name: 'PHOTOSHOP', level: 80 },
  { name: 'GIT & DEVOPS', level: 80 },
  { name: 'FIGMA & PROTOTYPING', level: 90 },
];

export const TRAITS = [
  'Creatif',
  'Rigoureux',
  'Autonome',
  'Dynamique',
  'Collectif',
];
