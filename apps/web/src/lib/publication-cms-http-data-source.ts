import type { CmsPublicationDataSource } from "./publication-cms-data-source";
import type { CmsPublicationRecord } from "./publication-cms-contract";
import { isCmsPublicationRecord } from "./publication-cms-validator.ts";

export function createCmsHttpDataSource(
  endpoint: string,
): CmsPublicationDataSource {
  return {
    async getAll(): Promise<CmsPublicationRecord[]> {
      const response = await fetch(endpoint, {
        method: "GET",
        headers: {
          Accept: "application/json",
        },
        cache: "no-store",
      });

      if (!response.ok) {
        throw new Error(
          `CMS request failed with status ${response.status}.`,
        );
      }

      const data: unknown = await response.json();

      if (!Array.isArray(data)) {
        throw new Error(
          "CMS response must be an array of publications.",
        );
      }

      if (!data.every(isCmsPublicationRecord)) {
        throw new Error(
          "CMS response contains invalid publication records.",
        );
      }

      return data;
    },
  };
}
