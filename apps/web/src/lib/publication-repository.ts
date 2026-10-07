import type {
  Publication,
  PublicationType,
} from "./publication-model";

export type PublicationRepository = {
  getPublished(): Promise<Publication[]>;
  getBySlug(slug: string): Promise<Publication | undefined>;
  getByType(type: PublicationType): Promise<Publication[]>;
};

export { localPublicationRepository as publicationRepository } from "./publication-local-repository";
