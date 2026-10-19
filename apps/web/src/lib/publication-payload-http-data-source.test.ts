import assert from "node:assert/strict";
import { test } from "node:test";

import { createPayloadHttpDataSource } from "./publication-payload-http-data-source.ts";

const news = {
  id: 1,
  title: "HDS News",
  slug: "hds-news",
  description: "News description",
  contentHTML: "<p>News content</p>",
  publishedAt: "2026-10-14T12:00:00Z",
  status: "published",
  createdAt: "2026-10-14T10:00:00Z",
  updatedAt: "2026-10-14T12:00:00Z",
};

test("fetches published Payload news", async (t) => {
  const originalFetch = globalThis.fetch;
  t.after(() => { globalThis.fetch = originalFetch; });

  globalThis.fetch = async () =>
    new Response(JSON.stringify({
      docs: [news],
      totalPages: 1,
    }), { status: 200 });

  const source = createPayloadHttpDataSource(
    "http://localhost:3002/api/news",
  );

  const records = await source.getAll();

  assert.equal(records.length, 1);
  assert.equal(records[0].slug, "hds-news");
  assert.deepEqual(records[0].content, ["News content"]);
});

test("does not expose draft news", async (t) => {
  const originalFetch = globalThis.fetch;
  t.after(() => { globalThis.fetch = originalFetch; });

  globalThis.fetch = async () =>
    new Response(JSON.stringify({
      docs: [{ ...news, status: "draft" }],
      totalPages: 1,
    }), { status: 200 });

  const source = createPayloadHttpDataSource(
    "http://localhost:3002/api/news",
  );

  assert.deepEqual(await source.getAll(), []);
});

test("loads multiple pages", async (t) => {
  const originalFetch = globalThis.fetch;
  t.after(() => { globalThis.fetch = originalFetch; });

  const requestedPages: string[] = [];

  globalThis.fetch = async (input) => {
    const url = new URL(String(input));
    const page = url.searchParams.get("page") ?? "";
    requestedPages.push(page);

    return new Response(JSON.stringify({
      docs: [{ ...news, id: Number(page), slug: `news-${page}` }],
      totalPages: 2,
    }), { status: 200 });
  };

  const source = createPayloadHttpDataSource(
    "http://localhost:3002/api/news",
  );

  const records = await source.getAll();

  assert.equal(records.length, 2);
  assert.deepEqual(requestedPages, ["1", "2"]);
});

test("rejects HTTP errors", async (t) => {
  const originalFetch = globalThis.fetch;
  t.after(() => { globalThis.fetch = originalFetch; });

  globalThis.fetch = async () =>
    new Response("Server error", { status: 500 });

  const source = createPayloadHttpDataSource(
    "http://localhost:3002/api/news",
  );

  await assert.rejects(
    () => source.getAll(),
    /Payload CMS request failed: HTTP 500/,
  );
});

test("rejects invalid API responses", async (t) => {
  const originalFetch = globalThis.fetch;
  t.after(() => { globalThis.fetch = originalFetch; });

  globalThis.fetch = async () =>
    new Response(JSON.stringify({
      message: "Unexpected response",
    }), { status: 200 });

  const source = createPayloadHttpDataSource(
    "http://localhost:3002/api/news",
  );

  await assert.rejects(
    () => source.getAll(),
    /Invalid Payload CMS response/,
  );
});