import type {
  Publication,
  PublicationType,
} from "./publication-model";
import { localPublicationRepository } from "./publication-local-repository";
import { getPublicationSource } from "./publication-source";
import { createConfiguredCmsPublicationRepository } from "./publication-cms-factory";

export type PublicationRepository = {
  getPublished(): Promise<Publication[]>;
  getBySlug(slug: string): Promise<Publication | undefined>;
  getByType(type: PublicationType): Promise<Publication[]>;
};

function createPublicationRepository(): PublicationRepository {
  const source = getPublicationSource();

  switch (source) {
    case "local":
      return localPublicationRepository;

   case "cms":
  return createConfiguredCmsPublicationRepository();
  }
}

export const publicationRepository =
  createPublicationRepository();
