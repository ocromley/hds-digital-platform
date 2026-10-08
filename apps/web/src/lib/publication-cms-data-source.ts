import type { CmsPublicationRecord } from "./publication-cms-contract";

export type CmsPublicationDataSource = {
  getAll(): Promise<CmsPublicationRecord[]>;
};
