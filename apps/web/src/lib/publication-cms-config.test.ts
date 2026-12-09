import assert from "node:assert/strict";
import { test } from "node:test";

import { getCmsPublicationsEndpoint } from "./publication-cms-config.ts";

test("accepts a valid HTTPS endpoint", () => {
  assert.equal(
    getCmsPublicationsEndpoint(
      "https://cms.example.test/api/publications",
    ),
    "https://cms.example.test/api/publications",
  );
});

test("rejects a missing CMS endpoint", () => {
  assert.throws(
    () => getCmsPublicationsEndpoint(""),
    /CMS_PUBLICATIONS_ENDPOINT is not configured/,
  );
});

test("rejects an invalid URL", () => {
  assert.throws(
    () => getCmsPublicationsEndpoint("not-a-url"),
    /CMS_PUBLICATIONS_ENDPOINT must be a valid URL/,
  );
});

test("rejects a non-HTTP protocol", () => {
  assert.throws(
    () => getCmsPublicationsEndpoint("ftp://cms.example.test"),
    /CMS_PUBLICATIONS_ENDPOINT must use HTTP or HTTPS/,
  );
});
