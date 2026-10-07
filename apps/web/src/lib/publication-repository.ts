import {
  getPublicationBySlug,
  getPublishedPublications,
  getPublicationsByType,
  type Publication,
  type PublicationType,
} from "./publications";

export type PublicationRepository = {
  getPublished(): Promise<Publication[]>;
  getBySlug(slug: string): Promise<Publication | undefined>;
  getByType(type: PublicationType): Promise<Publication[]>;
};

export const publicationRepository: PublicationRepository = {
  async getPublished() {
    return getPublishedPublications();
  },

  async getBySlug(slug) {
    return getPublicationBySlug(slug);
  },

  async getByType(type) {
    return getPublicationsByType(type);
  },
};
