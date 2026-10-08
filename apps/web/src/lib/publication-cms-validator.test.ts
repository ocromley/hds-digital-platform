import assert from "node:assert/strict";
import { test } from "node:test";

import { isCmsPublicationRecord } from "./publication-cms-validator.ts";

const validRecord = {
  id: "1",
  slug: "hds-news",
  type: "news",
  status: "published",
  title: "HDS News",
  excerpt: "News excerpt",
  content: ["News content"],
  publishedAt: "2026-10-08T12:00:00Z",
  createdAt: "2026-10-07T12:00:00Z",
  updatedAt: "2026-10-08T12:00:00Z",
};

test("accepts a valid CMS publication", () => {
  assert.equal(isCmsPublicationRecord(validRecord), true);
});

test("rejects a publication without a title", () => {
  const { title, ...invalidRecord } = validRecord;

  assert.equal(isCmsPublicationRecord(invalidRecord), false);
});

test("rejects an unknown publication status", () => {
  const invalidRecord = {
    ...validRecord,
    status: "unknown",
  };

  assert.equal(isCmsPublicationRecord(invalidRecord), false);
});
