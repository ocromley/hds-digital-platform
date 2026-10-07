import type {
  Publication,
  PublicationType,
} from "./publication-model";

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
