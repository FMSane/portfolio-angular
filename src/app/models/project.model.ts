// src/app/models/project.model.ts
export interface Tech {
  name: string;
  icon: string;
  id: string;
}

export interface BusinessFlow {
  icon: string;
  title: { es: string; en: string };
  summary: { es: string; en: string };
  steps: { es: string[]; en: string[] };
}

export interface TechnicalTradeOff {
  decision: { es: string; en: string };
  rationale: { es: string; en: string };
  tradeOff: { es: string; en: string };
}

export interface LocalizedText {
  es: string;
  en: string;
}

export interface ProjectHighlight {
  icon: string; // Material Symbol (ej: 'hub', 'payments', 'verified_user', 'cloud_done')
  title: LocalizedText;
  description: LocalizedText;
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
  isPrivateRepo?: boolean;
  featured?: boolean;
  status?: 'development' | 'completed' | 'production';
  role?: LocalizedText;
  year?: string;
  highlights?: ProjectHighlight[];
  architectureDiagram?: string;
  businessFlows?: BusinessFlow[];
  tradeOffs?: TechnicalTradeOff[];
}