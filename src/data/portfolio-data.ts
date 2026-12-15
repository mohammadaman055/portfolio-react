import portfolioData from './portfolio-data.json';

export interface PersonalInfo {
  name: string;
  title: string;
  email: string;
  location: string;
  avatar: string;
  social: {
    github: string;
    linkedin: string;
    twitter: string;
    email: string;
  };
}

export interface AboutData {
  description: string[];
  highlights: string[];
  stats: {
    label: string;
    value: string;
  }[];
}

export interface Skill {
  name: string;
  category: string;
  level?: number;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  tags: string[];
  githubUrl: string;
  liveUrl: string;
  featured: boolean;
  year: number;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  description: string[];
  technologies: string[];
  type: string;
}

export interface Education {
  id: string;
  institution: string;
  logo: string;
  degree: string;
  field: string;
  period: string;
  location: string;
  description: string;
  gpa?: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  logo: string;
  date: string;
  credentialId: string;
  url: string;
  icon: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export const personalInfo: PersonalInfo = portfolioData.personal;
export const aboutData: AboutData = portfolioData.about;
export const skills: Skill[] = portfolioData.skills;
export const projects: Project[] = portfolioData.projects;
export const experience: Experience[] = portfolioData.experience;
export const education: Education[] = portfolioData.education;
export const certifications: Certification[] = portfolioData.certifications;
