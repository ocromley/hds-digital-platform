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
  seoTitle?: string;
  seoDescription?: string;
};

export const publicationTypeLabels: Record<PublicationType, string> = {
  news: "Новини",
  statement: "Заяви",
  press: "Пресслужба",
};

export const publications: Publication[] = [];

export function getPublishedPublications(): Publication[] {
  return publications
    .filter((publication) => publication.status === "published")
    .sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() -
        new Date(a.publishedAt).getTime(),
    );
}

export function getPublicationBySlug(
  slug: string,
): Publication | undefined {
  return publications.find(
    (publication) =>
      publication.slug === slug &&
      publication.status === "published",
  );
}

export function getPublicationsByType(
  type: PublicationType,
): Publication[] {
  return getPublishedPublications().filter(
    (publication) => publication.type === type,
  );
}

export function getPublicationTypeLabel(
  type: PublicationType,
): string {
  return publicationTypeLabels[type];
}

export function formatPublicationDate(
  publishedAt: string,
): string {
  return new Intl.DateTimeFormat("uk-UA", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date(publishedAt));
}
