import type {
  Publication,
  PublicationType,
} from "./publication-model";

export {
  publicationStatuses,
  publicationTypes,
} from "./publication-model";

export type {
  Publication,
  PublicationStatus,
  PublicationType,
} from "./publication-model";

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
