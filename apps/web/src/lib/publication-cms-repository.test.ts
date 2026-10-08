import assert from "node:assert/strict";
import { test } from "node:test";

import { createCmsPublicationRepository } from "./publication-cms-repository.ts";
import type { CmsPublicationRecord } from "./publication-cms-contract.ts";

const baseRecord: CmsPublicationRecord = {
  id: "1",
  slug: "first-news",
  type: "news",
  status: "published",
  title: "First news",
  excerpt: "First excerpt",
  content: ["First content"],
  publishedAt: "2026-10-01T12:00:00Z",
  createdAt: "2026-09-30T12:00:00Z",
  updatedAt: "2026-10-01T12:00:00Z",
};

const records: CmsPublicationRecord[] = [
  baseRecord,
  {
    ...baseRecord,
    id: "2",
    slug: "second-news",
    publishedAt: "2026-10-05T12:00:00Z",
  },
  {
    ...baseRecord,
    id: "3",
    slug: "draft-news",
    status: "draft",
  },
  {
    ...baseRecord,
    id: "4",
    slug: "official-statement",
    type: "statement",
  },
];

const repository = createCmsPublicationRepository({
  async getAll() {
    return records;
  },
});

test("returns only published materials", async () => {
  const publications = await repository.getPublished();

  assert.equal(publications.length, 3);
  assert.ok(publications.every((item) => item.status === "published"));
});

test("sorts publications from newest to oldest", async () => {
  const publications = await repository.getPublished();

  assert.equal(publications[0].slug, "second-news");
});

test("does not expose drafts by slug", async () => {
  const publication = await repository.getBySlug("draft-news");

  assert.equal(publication, undefined);
});

test("filters publications by type", async () => {
  const publications = await repository.getByType("statement");

  assert.equal(publications.length, 1);
  assert.equal(publications[0].slug, "official-statement");
});
