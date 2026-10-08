import type {
  Publication,
  PublicationType,
} from "./publication-model";
import { localPublicationRepository } from "./publication-local-repository";
import { getPublicationSource } from "./publication-source";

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
      throw new Error(
        "CMS publication repository is not implemented yet.",
      );
  }
}

export const publicationRepository =
  createPublicationRepository();
