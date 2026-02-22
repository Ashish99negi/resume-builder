export type WizardStep =
  | 'personal'
  | 'experience'
  | 'skills'
  | 'education'
  | 'projects'
  | 'summary';

export type TemplateType =
  | 'modern'
  | 'classic'
  | 'minimal'
  | 'creative'
  | 'professional'
  | 'executive'
  | 'developer'
  | 'compact'
  | 'timeline';

export type ColorTheme =
  | 'blue'
  | 'purple'
  | 'green'
  | 'orange'
  | 'red';

export type SkillLevel =
  | 'beginner'
  | 'intermediate'
  | 'advanced'
  | 'expert';

export interface Resume {
  personalInfo: PersonalInfo;
  experience: Experience[];
  education: Education[];
  skills: Skill[];
  projects: Project[];
  certifications: Certification[];
  selectedTemplate: TemplateType;
  theme: ColorTheme;
}

export interface PersonalInfo {
  fullName: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
  website: string;
  summary: string;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  location: string;
  startDate: Date | null;
  endDate: Date | null;
  current: boolean;
  description: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  location: string;
  startDate: Date | null;
  endDate: Date | null;
  current: boolean;
  gpa: string;
  description: string;
}

export interface Skill {
  id: string;
  name: string;
  level: SkillLevel;
  category: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  url: string;
  github: string;
  startDate: Date | null;
  endDate: Date | null;
  current: boolean;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  issueDate: Date | null;
  expiryDate: Date | null;
  credentialId: string;
  url: string;
}

export interface ThemeColors {
  primary: string;
  secondary: string;
  accent: string;
  text: string;
  background: string;
}

export const THEME_COLORS: Record<ColorTheme, ThemeColors> = {
  blue: {
    primary: '#3B82F6',
    secondary: '#2563EB',
    accent: '#60A5FA',
    text: '#1F2937',
    background: '#FFFFFF'
  },
  purple: {
    primary: '#9333EA',
    secondary: '#7C3AED',
    accent: '#A78BFA',
    text: '#1F2937',
    background: '#FFFFFF'
  },
  green: {
    primary: '#10B981',
    secondary: '#059669',
    accent: '#34D399',
    text: '#1F2937',
    background: '#FFFFFF'
  },
  orange: {
    primary: '#F59E0B',
    secondary: '#D97706',
    accent: '#FBBF24',
    text: '#1F2937',
    background: '#FFFFFF'
  },
  red: {
    primary: '#EF4444',
    secondary: '#DC2626',
    accent: '#F87171',
    text: '#1F2937',
    background: '#FFFFFF'
  }
};

export const DEFAULT_RESUME: Resume = {
  personalInfo: {
    fullName: '',
    title: '',
    email: '',
    phone: '',
    location: '',
    linkedin: '',
    github: '',
    website: '',
    summary: ''
  },
  experience: [],
  education: [],
  skills: [],
  projects: [],
  certifications: [],
  selectedTemplate: 'modern',
  theme: 'blue'
};

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 11)}`;
}

export function createEmptyExperience(): Experience {
  return {
    id: generateId(),
    company: '',
    position: '',
    location: '',
    startDate: null,
    endDate: null,
    current: false,
    description: ''
  };
}

export function createEmptyEducation(): Education {
  return {
    id: generateId(),
    institution: '',
    degree: '',
    field: '',
    location: '',
    startDate: null,
    endDate: null,
    current: false,
    gpa: '',
    description: ''
  };
}

export function createEmptySkill(): Skill {
  return {
    id: generateId(),
    name: '',
    level: 'intermediate',
    category: ''
  };
}

export function createEmptyProject(): Project {
  return {
    id: generateId(),
    name: '',
    description: '',
    technologies: [],
    url: '',
    github: '',
    startDate: null,
    endDate: null,
    current: false
  };
}

export function createEmptyCertification(): Certification {
  return {
    id: generateId(),
    name: '',
    issuer: '',
    issueDate: null,
    expiryDate: null,
    credentialId: '',
    url: ''
  };
}
