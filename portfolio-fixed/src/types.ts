export interface Project {
  id: string;
  title: string;
  category: 'branding' | 'print' | 'digital';
  tags: string[];
  imageUrl: string;
  secondaryImageUrl?: string;
  year: string;
  client: string;
  brief: string;
  process: {
    title: string;
    description: string;
  }[];
  result: string;
  outcome: string;
  specs?: {
    role: string;
    tools: string;
    format: string;
    pages: string;
    style: string;
  };
  deliverables?: string[];
  projectDetails?: {
    client: string;
    industry: string;
    services: string;
    tools: string;
  };
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface ContactFormInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}
