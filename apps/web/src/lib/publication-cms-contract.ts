import type {
  PublicationStatus,
  PublicationType,
} from "./publication-model";

export type CmsPublicationInput = {
  slug: string;
  type: PublicationType;
  status: PublicationStatus;
  title: string;
  excerpt: string;
  content: string[];
  contentHTML?: string;
  publishedAt?: string | null;
  author?: string;
  source?: string;
  seoTitle?: string;
  seoDescription?: string;
};

export type CmsPublicationRecord =
  CmsPublicationInput & {
    id: string;
    createdAt: string;
    updatedAt: string;
  };
