export type ThemeMode = 'dark' | 'light';

export interface PersonalInfo {
  name: string;
  headline: string;
  location: string;
  email: string;
  github: string;
  linkedin: string;
  about: string[];
  focusAreas: string[];
  interests: string[];
  /** Path under public/, e.g. "/resume/Basumati Pradhan_Resume(1).pdf". Leave empty until uploaded. */
  resumeFile: string;
  resumeDownloadName: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  field: string;
  institution: string;
  location: string;
  duration: string;
  currentYear: string;
  cgpa: string;
  highlights?: string[];
}

export interface SkillCategory {
  id: string;
  category: string;
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location?: string;
  period: string;
  summary: string;
  responsibilities: string[];
  technologies?: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  features: string[];
  technologies: string[];
  github?: string;
  demo?: string;
  image?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  issueDate?: string;
  credentialId?: string;
  verificationUrl?: string;
  /** Path under public/certificates/, e.g. "/certificates/python-ds.pdf" or ".png" */
  file?: string;
  fileType?: 'pdf' | 'image';
}

export type AchievementCategory = 'scholarship' | 'hackathon' | 'award';

export interface AchievementItem {
  id: string;
  title: string;
  role?: string;
  organization?: string;
  year?: string;
  category: AchievementCategory;
  description?: string;
}
