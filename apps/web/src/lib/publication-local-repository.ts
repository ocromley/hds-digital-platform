import {
  getPublicationBySlug,
  getPublishedPublications,
  getPublicationsByType,
} from "./publication-local-data";
import type { PublicationRepository } from "./publication-repository";

export const localPublicationRepository: PublicationRepository = {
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
