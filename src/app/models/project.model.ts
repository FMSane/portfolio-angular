// src/app/models/project.model.ts
export interface Tech {
  name: string;
  icon: string;
  id: string;
}

export interface LocalizedText {
  es: string;
  en: string;
}

export interface Project {
  id: string;
  title: LocalizedText;
  shortDescription: LocalizedText;
  fullDescription: LocalizedText;
  images: string[];
  techStack: string[];
  liveUrl?: string;
  repoUrl?: string;
  status?: 'development' | 'completed';
}