import { notFound } from "next/navigation";
import sanitizeHtml from "sanitize-html";

type CmsPage = {
  title: string;
  slug: string;
  status: string;
  description?: string;
  contentHTML?: string;
};

export default async function CmsDynamicPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const endpoint = new URL("http://127.0.0.1:3002/api/pages");

  endpoint.searchParams.set("where[slug][equals]", slug);
  endpoint.searchParams.set("where[status][equals]", "published");
  endpoint.searchParams.set("limit", "1");

  const response = await fetch(endpoint.toString(), {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Payload CMS HTTP ${response.status}`);
  }

  const data: { docs?: CmsPage[] } = await response.json();

  const page = data.docs?.[0];

  if (!page || page.status !== "published" || page.slug !== slug) {
    notFound();
  }

  const safeHTML = sanitizeHtml(page.contentHTML ?? "", {
    allowedTags: [
      "div", "p", "br",
      "h2", "h3", "h4", "h5", "h6",
      "strong", "b", "em", "i", "u", "s",
      "blockquote", "ul", "ol", "li",
      "a", "hr", "code", "pre",
      "table", "thead", "tbody", "tr", "th", "td",
      "span", "sup", "sub"
    ],
    allowedAttributes: {
      a: ["href", "title", "target", "rel"],
    },
    allowedSchemes: ["http", "https", "mailto"],
  });

  return (
    <main className="section container">
      <p className="eyebrow">ХДС</p>

      <h1>{page.title}</h1>

      {page.description && <p>{page.description}</p>}

      {safeHTML && (
        <div
          className="cms-content"
          dangerouslySetInnerHTML={{ __html: safeHTML }}
        />
      )}
    </main>
  );
}