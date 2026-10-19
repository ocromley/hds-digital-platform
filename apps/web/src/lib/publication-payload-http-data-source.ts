import type { CmsPublicationDataSource } from "./publication-cms-data-source";
import type { CmsPublicationRecord } from "./publication-cms-contract";
import { adaptPayloadNews } from "./publication-payload-adapter.ts";

export function createPayloadHttpDataSource(
  endpoint: string,
): CmsPublicationDataSource {
  return {
    async getAll(): Promise<CmsPublicationRecord[]> {
      const publications: CmsPublicationRecord[] = [];
      let page = 1;
      let totalPages = 1;

      do {
        const url = new URL(endpoint);
        url.searchParams.set(
          "where[status][equals]",
          "published",
        );
        url.searchParams.set("limit", "100");
        url.searchParams.set("page", String(page));

        const response = await fetch(url.toString(), {
          method: "GET",
          headers: {
            Accept: "application/json",
          },
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error(
            `Payload CMS request failed: HTTP ${response.status}`,
          );
        }

        const data: unknown = await response.json();

        if (
          typeof data !== "object" ||
          data === null ||
          !("docs" in data) ||
          !Array.isArray(data.docs) ||
          !("totalPages" in data) ||
          typeof data.totalPages !== "number" ||
          !Number.isSafeInteger(data.totalPages) ||
          data.totalPages < 0
        ) {
          throw new Error("Invalid Payload CMS response");
        }

        totalPages = data.totalPages;

        for (const item of data.docs) {
          if (
            typeof item !== "object" ||
            item === null ||
            typeof item.id !== "number" &&
              typeof item.id !== "string" ||
            typeof item.title !== "string" ||
            typeof item.slug !== "string" ||
            typeof item.status !== "string" ||
            typeof item.createdAt !== "string" ||
            typeof item.updatedAt !== "string"
          ) {
            throw new Error("Invalid Payload news record");
          }

          const record = adaptPayloadNews(item);

          if (record) {
            publications.push(record);
          }
        }

        page++;
      } while (page <= totalPages);

      return publications;
    },
  };
}