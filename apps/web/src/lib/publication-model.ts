export const publicationTypes = [
  "news",
  "statement",
  "press",
] as const;

export type PublicationType = (typeof publicationTypes)[number];

export const publicationStatuses = [
  "draft",
  "published",
  "archived",
] as const;

export type PublicationStatus = (typeof publicationStatuses)[number];

export type Publication = {
  slug: string;
  type: PublicationType;
  status: PublicationStatus;
  title: string;
  excerpt: string;
  publishedAt: string;
  author?: string;
  source?: string;
  content: string[];
  contentHTML?: string;
  seoTitle?: string;
  seoDescription?: string;
};
