import { notFound } from "next/navigation";

type LexicalNode = {
  type?: string;
  text?: string;
  children?: LexicalNode[];
};

type CmsPage = {
  title: string;
  slug: string;
  status: string;
  description?: string;
  content?: {
    root?: LexicalNode;
  };
};

function extractText(node?: LexicalNode): string {
  if (!node) return "";

  if (node.type === "text") {
    return node.text ?? "";
  }

  return (node.children ?? [])
    .map(extractText)
    .join("");
}

export default async function TestHdsPage() {
  const endpoint = new URL("http://localhost:3002/api/pages");

  endpoint.searchParams.set("where[slug][equals]", "test-hds");
  endpoint.searchParams.set("where[status][equals]", "published");
  endpoint.searchParams.set("limit", "1");

  let page: CmsPage | undefined;

  try {
    const response = await fetch(endpoint.toString(), {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(`CMS HTTP ${response.status}`);
    }

    const data: { docs?: CmsPage[] } = await response.json();
    page = data.docs?.[0];
  } catch (error) {
    console.error("Cannot load test page from CMS:", error);
    throw new Error("CMS is temporarily unavailable.");
  }

  if (!page || page.status !== "published") {
    notFound();
  }

  const content = extractText(page.content?.root);

  return (
    <main className="section container">
      <p className="eyebrow">Payload CMS</p>
      <h1>{page.title}</h1>
      {page.description && <p>{page.description}</p>}
      {content && <p>{content}</p>}
    </main>
  );
}
