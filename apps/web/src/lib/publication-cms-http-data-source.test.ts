import assert from "node:assert/strict";
import { test } from "node:test";

import { createCmsHttpDataSource } from "./publication-cms-http-data-source.ts";

test("fetches CMS publications from an HTTP endpoint", async (t) => {
  const originalFetch = globalThis.fetch;

  t.after(() => {
    globalThis.fetch = originalFetch;
  });

  const records = [
    {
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
    },
  ];

  globalThis.fetch = async () =>
    new Response(JSON.stringify(records), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
      },
    });

  const dataSource = createCmsHttpDataSource(
    "https://cms.example.test/api/publications",
  );

  const publications = await dataSource.getAll();

  assert.equal(publications.length, 1);
  assert.equal(publications[0].slug, "hds-news");
});

test("rejects unsuccessful CMS HTTP responses", async (t) => {
  const originalFetch = globalThis.fetch;

  t.after(() => {
    globalThis.fetch = originalFetch;
  });

  globalThis.fetch = async () =>
    new Response("Internal Server Error", {
      status: 500,
    });

  const dataSource = createCmsHttpDataSource(
    "https://cms.example.test/api/publications",
  );

  await assert.rejects(
    () => dataSource.getAll(),
    /CMS request failed with status 500/,
  );
});

test("rejects CMS responses that are not arrays", async (t) => {
  const originalFetch = globalThis.fetch;

  t.after(() => {
    globalThis.fetch = originalFetch;
  });

  globalThis.fetch = async () =>
    new Response(
      JSON.stringify({ message: "Unexpected response" }),
      {
        status: 200,
        headers: {
          "Content-Type": "application/json",
        },
      },
    );

  const dataSource = createCmsHttpDataSource(
    "https://cms.example.test/api/publications",
  );

  await assert.rejects(
    () => dataSource.getAll(),
    /CMS response must be an array of publications/,
  );
});

test("rejects invalid CMS publication records", async (t) => {
  const originalFetch = globalThis.fetch;

  t.after(() => {
    globalThis.fetch = originalFetch;
  });

  const invalidRecords = [
    {
      id: "1",
      slug: "invalid-news",
      type: "news",
      status: "unknown",
      title: "Invalid news",
      excerpt: "News excerpt",
      content: ["News content"],
      publishedAt: "2026-10-08T12:00:00Z",
      createdAt: "2026-10-07T12:00:00Z",
      updatedAt: "2026-10-08T12:00:00Z",
    },
  ];

  globalThis.fetch = async () =>
    new Response(JSON.stringify(invalidRecords), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
      },
    });

  const dataSource = createCmsHttpDataSource(
    "https://cms.example.test/api/publications",
  );

  await assert.rejects(
    () => dataSource.getAll(),
    /CMS response contains invalid publication records/,
  );
});
