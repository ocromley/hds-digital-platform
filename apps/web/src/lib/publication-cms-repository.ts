import { toPublicPublication } from "./publication-cms-adapter.ts";
import type { CmsPublicationDataSource } from "./publication-cms-data-source";
import type { Publication } from "./publication-model";
import type { PublicationRepository } from "./publication-repository";

export function createCmsPublicationRepository(
  dataSource: CmsPublicationDataSource,
): PublicationRepository {
  async function getPublished(): Promise<Publication[]> {
    const records = await dataSource.getAll();

    return records
      .map(toPublicPublication)
      .filter((publication): publication is Publication =>
        publication !== undefined,
      )
      .sort(
        (a, b) =>
          Date.parse(b.publishedAt) - Date.parse(a.publishedAt),
      );
  }

  return {
    getPublished,

    async getBySlug(slug) {
      const publications = await getPublished();

      return publications.find(
        (publication) => publication.slug === slug,
      );
    },

    async getByType(type) {
      const publications = await getPublished();

      return publications.filter(
        (publication) => publication.type === type,
      );
    },
  };
}
