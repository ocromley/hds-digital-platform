import type { PublicationType } from "./publication-model";

export const publicationTypeLabels: Record<PublicationType, string> = {
  news: "Новини",
  statement: "Заяви",
  press: "Пресслужба",
};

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
