import assert from "node:assert/strict";
import { test } from "node:test";

import { adaptPayloadNews } from "./publication-payload-adapter.ts";

const validNews = {
  id: 1,
  title: "HDS Test News",
  slug: "test-news-hds",
  description: "Test publication",
  contentHTML: "<p>First paragraph</p><p>Second paragraph</p>",
  publishedAt: "2026-10-14T12:00:00Z",
  status: "published",
  createdAt: "2026-10-14T10:00:00Z",
  updatedAt: "2026-10-14T12:00:00Z",
};

test("converts published Payload news", () => {
  const result = adaptPayloadNews(validNews);

  assert.ok(result);
  assert.equal(result.id, "1");
  assert.equal(result.slug, "test-news-hds");
  assert.equal(result.type, "news");
  assert.equal(result.status, "published");
  assert.equal(result.excerpt, "Test publication");
  assert.deepEqual(result.content, [
    "First paragraph",
    "Second paragraph",
  ]);
});

test("rejects draft Payload news", () => {
  const result = adaptPayloadNews({
    ...validNews,
    status: "draft",
  });

  assert.equal(result, undefined);
});

test("rejects news without publication date", () => {
  const result = adaptPayloadNews({
    ...validNews,
    publishedAt: null,
  });

  assert.equal(result, undefined);
});