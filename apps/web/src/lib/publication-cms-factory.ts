import { getCmsPublicationsEndpoint } from "./publication-cms-config.ts";
import { createCmsHttpDataSource } from "./publication-cms-http-data-source.ts";
import { createCmsPublicationRepository } from "./publication-cms-repository.ts";
import type { PublicationRepository } from "./publication-repository";

export function createConfiguredCmsPublicationRepository():
  PublicationRepository {
  const endpoint = getCmsPublicationsEndpoint();

  const dataSource = createCmsHttpDataSource(endpoint);

  return createCmsPublicationRepository(dataSource);
}
