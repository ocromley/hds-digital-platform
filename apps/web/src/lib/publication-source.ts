export const publicationSources = [
  "local",
  "cms",
] as const;

export type PublicationSource =
  (typeof publicationSources)[number];

export function getPublicationSource(): PublicationSource {
  const configuredSource = process.env.PUBLICATION_SOURCE;

  if (configuredSource === "cms") {
    throw new Error(
      "CMS publication source is not configured yet.",
    );
  }

  return "local";
}
