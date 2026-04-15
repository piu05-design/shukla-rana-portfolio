export type Category =
  | { creativeFiction: null }
  | { blog: null }
  | { youtube: null }
  | { instagram: null }
  | { caseStudy: null };

export type CategoryKey =
  | "creativeFiction"
  | "blog"
  | "youtube"
  | "instagram"
  | "caseStudy";

export interface PortfolioItem {
  id: bigint;
  title: string;
  category: Category;
  description: string;
  excerpt: string;
  content: string;
  tags: string[];
  datePublished: bigint;
}

export interface CaseStudy {
  id: bigint;
  title: string;
  clientChallenge: string;
  writingProcess: string;
  results: string;
  beforeSnapshot: string;
  afterSnapshot: string;
  metrics: string[];
}

export interface ContactSubmission {
  id: bigint;
  name: string;
  email: string;
  projectDescription: string;
  submittedAt: bigint;
}

export interface ContactInput {
  name: string;
  email: string;
  projectDescription: string;
}

export function getCategoryKey(category: Category): CategoryKey {
  return Object.keys(category)[0] as CategoryKey;
}

export const CATEGORY_LABELS: Record<CategoryKey, string> = {
  creativeFiction: "Creative Fiction",
  blog: "Blog Posts",
  youtube: "YouTube Scripts",
  instagram: "Instagram Content",
  caseStudy: "Case Studies",
};

export const CATEGORY_COLORS: Record<CategoryKey, string> = {
  creativeFiction: "bg-primary/10 text-primary border-primary/20",
  blog: "bg-accent/10 text-accent border-accent/20",
  youtube: "bg-destructive/10 text-destructive border-destructive/20",
  instagram: "bg-secondary text-secondary-foreground border-border",
  caseStudy: "bg-muted text-muted-foreground border-border",
};
