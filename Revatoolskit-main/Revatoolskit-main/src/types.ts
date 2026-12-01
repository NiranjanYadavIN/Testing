export interface FAQItem {
  question: string;
  answer: string;
}

export interface SeoData {
  seoTitle?: string;
  metaDescription?: string;
  h1Heading?: string;
  shortIntro?: string;
  features?: string[];
  howToUseSteps?: string[];
  benefits?: string[];
  useCases?: string[];
  seoContentMarkdown?: string;
  faqs?: FAQItem[];
}

export interface ToolItem extends SeoData {
  id: string;
  name: string;
  slug: string;
  category: string;
  description: string;
  icon: string; // Dynamic icon identifier from Lucide
}

