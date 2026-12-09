import assert from "node:assert/strict";
import { test } from "node:test";
import { createConfiguredCmsPublicationRepository } from "./publication-cms-factory.ts";

test("rejects CMS initialization without an endpoint", () => {
  const previousEndpoint = process.env.CMS_PUBLICATIONS_ENDPOINT;

  try {
    delete process.env.CMS_PUBLICATIONS_ENDPOINT;

    assert.throws(
      () => createConfiguredCmsPublicationRepository(),
      /CMS_PUBLICATIONS_ENDPOINT is not configured/,
    );
  } finally {
    if (previousEndpoint === undefined) {
      delete process.env.CMS_PUBLICATIONS_ENDPOINT;
    } else {
      process.env.CMS_PUBLICATIONS_ENDPOINT = previousEndpoint;
    }
  }
});
