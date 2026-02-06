
export interface ProcessStep {
  image: string;
  caption: string;
}

export interface Project {
  id: string;
  index: string;
  title: string;
  category: string;
  description: string;
  longDescription: string;
  image: string;
  color: string;
  process: ProcessStep[];
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}

export enum SkillType {
  TYPOGRAPHY = 'Typography',
  BRANDING = 'Branding',
  PACKAGING = 'Packaging',
  UXUI = 'UX/UI',
  MOTION = 'Motion Design'
}
