import type { Metadata } from "next";
import Link from "next/link";
import sanitizeHtml from "sanitize-html";
import { notFound } from "next/navigation";
import {
  formatPublicationDate,
  getPublicationTypeLabel,
} from "../../../lib/publication-display";
import { publicationRepository } from "../../../lib/publication-repository";

type PublicationPageProps = {
  params: Promise<{
    slug: string;
  }>;
};


export async function generateStaticParams() {
  return (await publicationRepository.getPublished()).map((publication) => ({
    slug: publication.slug,
  }));
}

export async function generateMetadata({
  params,
}: PublicationPageProps): Promise<Metadata> {
  const { slug } = await params;
  const publication = await publicationRepository.getBySlug(slug);

  if (!publication) {
    return {
      title: "Публікацію не знайдено",
    };
  }

  return {
    title: publication.seoTitle ?? publication.title,
    description:
      publication.seoDescription ?? publication.excerpt,
  };
}

export default async function PublicationPage({
  params,
}: PublicationPageProps) {
  const { slug } = await params;
  const publication = await publicationRepository.getBySlug(slug);

  if (!publication) {
    notFound();
  }

  const publicationDate = formatPublicationDate(
    publication.publishedAt,
  );
  const typeLabel = getPublicationTypeLabel(publication.type);

  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">{typeLabel}</p>

          <h1>{publication.title}</h1>

          <div className="content-meta">
            <span>{publicationDate}</span>
            {publication.author ? (
              <span>{publication.author}</span>
            ) : null}
          </div>

          <p className="page-lead">{publication.excerpt}</p>
        </div>
      </section>

      <section className="content-section">
        <div className="container">
          <article className="content-card">
            {publication.contentHTML?.trim() ? (
              <div
                className="cms-content"
                dangerouslySetInnerHTML={{
                  __html: sanitizeHtml(publication.contentHTML, {
                    allowedTags: [
                      "div", "p", "br",
                      "h2", "h3", "h4", "h5", "h6",
                      "strong", "b", "em", "i", "u", "s",
                      "blockquote", "ul", "ol", "li",
                      "a", "hr", "code", "pre",
                      "table", "thead", "tbody", "tr", "th", "td",
                      "span", "sup", "sub",
                    ],
                    allowedAttributes: {
                      a: ["href", "title", "target", "rel"],
                    },
                    allowedSchemes: ["http", "https", "mailto"],
                  }),
                }}
              />
            ) : (
              publication.content.map((paragraph, index) => (
                <p key={`${publication.slug}-${index}`}>
                  {paragraph}
                </p>
              ))
            )}

            {publication.source ? (
              <p>
                <strong>Джерело:</strong> {publication.source}
              </p>
            ) : null}
          </article>

          <div className="section-actions">
            <Link className="text-link" href="/news">
              ← До інформаційного центру
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
