export function getCmsPublicationsEndpoint(
  value: string | undefined = process.env.CMS_PUBLICATIONS_ENDPOINT,
): string {
  const endpoint = value?.trim();

  if (!endpoint) {
    throw new Error(
      "CMS_PUBLICATIONS_ENDPOINT is not configured.",
    );
  }

  let url: URL;

  try {
    url = new URL(endpoint);
  } catch {
    throw new Error(
      "CMS_PUBLICATIONS_ENDPOINT must be a valid URL.",
    );
  }

  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw new Error(
      "CMS_PUBLICATIONS_ENDPOINT must use HTTP or HTTPS.",
    );
  }

  return endpoint;
}
