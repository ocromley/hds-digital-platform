import assert from "node:assert/strict";
import { test } from "node:test";
import { getPublicationSource } from "./publication-source.ts";

test("uses local source when no source is configured", () => {
  const previousSource = process.env.PUBLICATION_SOURCE;

  try {
    delete process.env.PUBLICATION_SOURCE;

    assert.equal(getPublicationSource(), "local");
  } finally {
    if (previousSource === undefined) {
      delete process.env.PUBLICATION_SOURCE;
    } else {
      process.env.PUBLICATION_SOURCE = previousSource;
    }
  }
});

test("rejects CMS source until integration is enabled", () => {
  const previousSource = process.env.PUBLICATION_SOURCE;

  try {
    process.env.PUBLICATION_SOURCE = "cms";

    assert.throws(
      () => getPublicationSource(),
      /CMS publication source is not configured yet/,
    );
  } finally {
    if (previousSource === undefined) {
      delete process.env.PUBLICATION_SOURCE;
    } else {
      process.env.PUBLICATION_SOURCE = previousSource;
    }
  }
});
