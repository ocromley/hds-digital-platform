import { getCmsPublicationsEndpoint } from "./publication-cms-config.ts";
import { createPayloadHttpDataSource } from "./publication-payload-http-data-source.ts";
import { createCmsPublicationRepository } from "./publication-cms-repository.ts";
import type { PublicationRepository } from "./publication-repository";

export function createConfiguredCmsPublicationRepository():
  PublicationRepository {
  const endpoint = getCmsPublicationsEndpoint();

  const dataSource = createPayloadHttpDataSource(endpoint);

  return createCmsPublicationRepository(dataSource);
}
