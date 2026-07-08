export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  highlights: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  location: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'ecommerce' | 'marketing' | 'va';
  description: string;
  longDescription: string;
  technologies: string[];
  metrics: string;
  image: string;
  ebayAmazonSpecific?: boolean;
}

export interface BlogPostItem {
  id: string;
  title: string;
  summary: string;
  content: string;
  category: 'E-commerce' | 'eBay/Amazon' | 'Marketing' | 'Business';
  date: string;
  readTime: string;
  author: string;
  tags: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year: number;
}

export interface LanguageItem {
  language: string;
  proficiency: string;
}
