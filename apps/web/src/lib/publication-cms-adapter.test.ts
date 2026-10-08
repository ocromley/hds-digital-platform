import assert from "node:assert/strict";
import { test } from "node:test";

import { toPublicPublication } from "./publication-cms-adapter.ts";
import type { CmsPublicationRecord } from "./publication-cms-contract.ts";

const baseRecord: CmsPublicationRecord = {
  id: "test-1",
  slug: "test-publication",
  type: "news",
  status: "published",
  title: "Test publication",
  excerpt: "Test excerpt",
  content: ["Test content"],
  publishedAt: "2026-10-08T12:00:00Z",
  createdAt: "2026-10-07T12:00:00Z",
  updatedAt: "2026-10-08T12:00:00Z",
};

test("draft publications are not public", () => {
  const result = toPublicPublication({
    ...baseRecord,
    status: "draft",
  });

  assert.equal(result, undefined);
});

test("archived publications are not public", () => {
  const result = toPublicPublication({
    ...baseRecord,
    status: "archived",
  });

  assert.equal(result, undefined);
});

test("published publications with a valid date are public", () => {
  const result = toPublicPublication(baseRecord);

  assert.ok(result);
  assert.equal(result.slug, "test-publication");
  assert.equal(result.status, "published");
});

test("published publications without a date are not public", () => {
  const result = toPublicPublication({
    ...baseRecord,
    publishedAt: null,
  });

  assert.equal(result, undefined);
});
