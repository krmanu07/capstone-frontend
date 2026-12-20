export interface Project {
  id: string;
  title: string;
  category: string;
  abstract: string;
  techStack: string[];
  features: string[];
  includes: string[];     // what the buyer gets
  price: number;          // in INR
  youtubeUrl: string;
  hasDemo: boolean;
  createdAt: string;
}