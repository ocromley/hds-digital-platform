import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getPublicationBySlug,
  getPublishedPublications,
} from "../../../lib/publications";

type PublicationPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

const publicationTypeLabels = {
  news: "Новини",
  statement: "Заяви",
  press: "Пресслужба",
} as const;

export function generateStaticParams() {
  return getPublishedPublications().map((publication) => ({
    slug: publication.slug,
  }));
}

export async function generateMetadata({
  params,
}: PublicationPageProps): Promise<Metadata> {
  const { slug } = await params;
  const publication = getPublicationBySlug(slug);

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
  const publication = getPublicationBySlug(slug);

  if (!publication) {
    notFound();
  }

  const publicationDate = new Intl.DateTimeFormat("uk-UA", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date(publication.publishedAt));

  const typeLabel = publicationTypeLabels[publication.type];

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
            {publication.content.map((paragraph, index) => (
              <p key={`${publication.slug}-${index}`}>
                {paragraph}
              </p>
            ))}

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