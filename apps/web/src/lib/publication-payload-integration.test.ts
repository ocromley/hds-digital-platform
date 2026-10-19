import assert from "node:assert/strict";
import { test } from "node:test";

import { createPayloadHttpDataSource } from "./publication-payload-http-data-source.ts";
import { createCmsPublicationRepository } from "./publication-cms-repository.ts";

const endpoint = "http://127.0.0.1:3002/api/news";

test("Payload CMS integrates with publication repository", async () => {
  const dataSource = createPayloadHttpDataSource(endpoint);
  const repository = createCmsPublicationRepository(dataSource);

  const publications = await repository.getPublished();

  assert.ok(
    publications.length >= 1,
    "Expected at least one published publication",
  );

  const news = await repository.getBySlug("test-news-hds");

  assert.ok(news, "Expected published test news");
  assert.equal(news.slug, "test-news-hds");
  assert.equal(news.type, "news");
  assert.ok(news.title.trim().length > 0);
  assert.ok(news.content.length > 0);

  const newsPublications = await repository.getByType("news");

  assert.ok(
    newsPublications.some((item) => item.slug === "test-news-hds"),
    "Expected test news in news publications",
  );

  console.log("Published publications:", publications.length);
  console.log("Test news found:", news.slug);
  console.log("News publications:", newsPublications.length);
});