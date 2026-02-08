
export interface Project {
  title: string;
  stack: string[];
  description: string[];
  rank: 'S' | 'A' | 'B';
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface Experience {
  role: string;
  organization: string;
  period: string;
  points: string[];
}

export interface Education {
  institution: string;
  degree: string;
  location: string;
  period: string;
  extra?: string;
}
