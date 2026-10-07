import {
  getPublicationBySlug,
  getPublishedPublications,
  getPublicationsByType,
  type Publication,
  type PublicationType,
} from "./publications";

export type PublicationRepository = {
  getPublished(): Publication[];
  getBySlug(slug: string): Publication | undefined;
  getByType(type: PublicationType): Publication[];
};

export const publicationRepository: PublicationRepository = {
  getPublished() {
    return getPublishedPublications();
  },

  getBySlug(slug) {
    return getPublicationBySlug(slug);
  },

  getByType(type) {
    return getPublicationsByType(type);
  },
};
