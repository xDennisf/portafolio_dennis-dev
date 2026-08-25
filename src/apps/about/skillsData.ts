export interface SkillDetail {
  name: string;
  category: 'Frontend' | 'Backend & DB' | 'Dev Tools';
  tag: string;
  icon: string;
  level: number; // 0 - 100
}

export const ALL_SKILLS: SkillDetail[] = [
  // 1. FRONTEND
  { name: 'React', category: 'Frontend', tag: 'UI / SPA', icon: 'about', level: 95 },
  { name: 'TypeScript', category: 'Frontend', tag: 'Type-Safe', icon: 'doc', level: 92 },
  { name: 'JavaScript', category: 'Frontend', tag: 'ES6+ Logic', icon: 'doc', level: 95 },
  { name: 'Tailwind CSS', category: 'Frontend', tag: 'Styling', icon: 'paint', level: 92 },
  { name: 'HTML5 / CSS3', category: 'Frontend', tag: 'Semantic Web', icon: 'about', level: 95 },
  { name: 'Next.js', category: 'Frontend', tag: 'FullStack SSR', icon: 'explorer', level: 88 },

  // 2. BACKEND & DATABASE
  { name: 'Node.js', category: 'Backend & DB', tag: 'Runtime', icon: 'restart', level: 88 },
  { name: 'PostgreSQL', category: 'Backend & DB', tag: 'Relational DB', icon: 'explorer', level: 85 },
  { name: 'Express', category: 'Backend & DB', tag: 'Server API', icon: 'restart', level: 85 },
  { name: 'REST APIs', category: 'Backend & DB', tag: 'Architecture', icon: 'explorer', level: 90 },
  { name: 'SQL', category: 'Backend & DB', tag: 'Database Query', icon: 'folder', level: 85 },
  { name: 'Authentication', category: 'Backend & DB', tag: 'JWT & Security', icon: 'contact', level: 82 },

  // 3. DEV TOOLS & WORKFLOW
  { name: 'Git & GitHub', category: 'Dev Tools', tag: 'Version Control', icon: 'folder', level: 92 },
  { name: 'Figma (UI/UX)', category: 'Dev Tools', tag: 'Interface Design', icon: 'paint', level: 88 },
  { name: 'Vite / Tooling', category: 'Dev Tools', tag: 'Build System', icon: 'settings', level: 90 },
  { name: 'VS Code', category: 'Dev Tools', tag: 'Editor & IDE', icon: 'doc', level: 95 },
  { name: 'Docker / CI', category: 'Dev Tools', tag: 'Containers & DevOps', icon: 'restart', level: 80 },
  { name: 'Photoshop', category: 'Dev Tools', tag: 'Creative Assets', icon: 'paint', level: 82 },
];

export const FRONTEND_SKILLS = ALL_SKILLS.filter((s) => s.category === 'Frontend');
export const BACKEND_SKILLS = ALL_SKILLS.filter((s) => s.category === 'Backend & DB');
export const DEVTOOLS_SKILLS = ALL_SKILLS.filter((s) => s.category === 'Dev Tools');

export const SKILLS_DATA = ALL_SKILLS.map((s) => ({
  name: s.name.toUpperCase(),
  level: s.level,
}));

export const TRAITS = [
  'Creativo',
  'Riguroso',
  'Autónomo',
  'Dinámico',
  'Trabajo en equipo',
];
