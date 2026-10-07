import Link from "next/link";
import { PageShell } from "../../components/page-shell";
import { getPublishedPublications } from "../../lib/publications";

const publicationTypes = [
  {
    number: "01",
    title: "Новини",
    text: "Офіційна інформація про публічну діяльність, події, організаційні рішення та інші актуальні повідомлення ХДС.",
  },
  {
    number: "02",
    title: "Заяви",
    text: "Офіційні публічні позиції та заяви партії з питань, щодо яких оприлюднюється відповідна позиція ХДС.",
  },
  {
    number: "03",
    title: "Пресслужба",
    text: "Повідомлення, інформаційні матеріали та інші ресурси, призначені для роботи медіа.",
  },
];

const editorialPrinciples = [
  {
    number: "01",
    title: "Офіційне джерело",
    text: "Матеріали цього розділу мають чітко визначений статус і публікуються як офіційна інформація ХДС.",
  },
  {
    number: "02",
    title: "Дата і категорія",
    text: "Кожна публікація отримує дату, тип матеріалу та окрему сторінку для постійного посилання.",
  },
  {
    number: "03",
    title: "Архів публікацій",
    text: "Після підключення редакційної CMS матеріали формуватимуть структурований і доступний для пошуку архів.",
  },
];

export const metadata = {
  title: "Новини",
  description:
    "Офіційні новини, заяви, повідомлення та матеріали пресслужби Християнсько-Демократичного Союзу.",
};

export default function NewsPage() {
  const publishedPublications = getPublishedPublications();

  return (
    <>
      <PageShell eyebrow="Інформаційний центр" title="Новини">
        <p>
          Офіційні новини, заяви, повідомлення та матеріали пресслужби
          Християнсько-Демократичного Союзу.
        </p>
      </PageShell>

      <main>
        <section className="section container">
          <div className="section-intro">
            <div>
              <p className="eyebrow">Інформаційний центр</p>

              <h2>
                Офіційна
                <br />
                інформація ХДС
              </h2>
            </div>

            <div className="section-intro-copy">
              <p>
                Цей розділ об’єднує офіційні інформаційні матеріали партії
                та формує єдину точку доступу до новин, заяв і повідомлень
                пресслужби.
              </p>

              <p>
                Після підключення редакційної CMS тут буде доступна
                хронологічна стрічка публікацій, категорії матеріалів,
                пошук та архів.
              </p>
            </div>
          </div>

          <div className="values-grid">
            {publicationTypes.map((item) => (
              <article className="value-card" key={item.title}>
                <span className="pillar-number">{item.number}</span>

                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="institution-section">
          <div className="container institution-grid">
            <div>
              <p className="eyebrow eyebrow-light">Публікації</p>

              <h2>
                Новини.
                <br />
                Заяви.
                <br />
                Пресслужба.
              </h2>
            </div>

            <div className="institution-text">
              <p>
                Інформаційний центр розділяє матеріали за їхнім типом і
                статусом, щоб офіційна позиція, новина та повідомлення для
                медіа не змішувалися в єдиній неструктурованій стрічці.
              </p>

              <Link className="text-link text-link-light" href="/contacts">
                Контакти →
              </Link>
            </div>
          </div>
        </section>

        <section className="section container">
          <div className="section-intro">
            <div>
              <p className="eyebrow">Останні публікації</p>

              <h2>
                Інформаційна
                <br />
                стрічка
              </h2>
            </div>

            <div className="section-intro-copy">
              <p>
                Публікації з’являться тут після підключення редакційної
                системи та наповнення інформаційного центру офіційними
                матеріалами.
              </p>
            </div>
          </div>

          {publishedPublications.length > 0 ? (
            <div className="content-grid">
              {publishedPublications.map((publication) => {
                const typeLabel = {
                  news: "Новини",
                  statement: "Заяви",
                  press: "Пресслужба",
                }[publication.type];

                const publicationDate = new Intl.DateTimeFormat("uk-UA", {
                  day: "2-digit",
                  month: "long",
                  year: "numeric",
                }).format(new Date(publication.publishedAt));

                return (
                  <article className="content-card" key={publication.slug}>
                    <div className="content-meta">
                      <span>{typeLabel}</span>
                      <span>{publicationDate}</span>
                    </div>

                    <h3>
                      <Link href={`/news/${publication.slug}`}>
                        {publication.title}
                      </Link>
                    </h3>

                    <p>{publication.excerpt}</p>

                    <Link
                      className="text-link"
                      href={`/news/${publication.slug}`}
                    >
                      Читати →
                    </Link>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="content-card">
              <div className="content-meta">
                <span>Інформаційний центр</span>
                <span>—</span>
              </div>

              <h3>Публікацій поки немає</h3>

              <p>
                Офіційні матеріали з’являться в інформаційному центрі
                після їх публікації редакцією ХДС.
              </p>
            </div>
          )}
        </section>

        <section className="institution-section">
          <div className="container institution-grid">
            <div>
              <p className="eyebrow eyebrow-light">Редакційний принцип</p>

              <h2>
                Джерело.
                <br />
                Статус.
                <br />
                Архів.
              </h2>
            </div>

            <div className="institution-text">
              <p>
                Кожен матеріал інформаційного центру має бути
                ідентифікований за типом публікації, датою та статусом.
                Це створює послідовний публічний архів офіційної
                комунікації партії.
              </p>

              <Link className="text-link text-link-light" href="/documents">
                Офіційні документи →
              </Link>
            </div>
          </div>
        </section>

        <section className="section container">
          <div className="section-intro">
            <div>
              <p className="eyebrow">Стандарт публікації</p>

              <h2>
                Структурована
                <br />
                інформація
              </h2>
            </div>

            <p className="section-intro-copy">
              Редакційна архітектура має забезпечувати зрозумілий статус
              матеріалу, постійне посилання та можливість знайти
              публікацію в архіві.
            </p>
          </div>

          <div className="values-grid">
            {editorialPrinciples.map((item) => (
              <article className="value-card" key={item.title}>
                <span className="pillar-number">{item.number}</span>

                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section home-documents">
          <div className="container documents-callout">
            <div>
              <p className="eyebrow">Для медіа</p>

              <h2>
                Пресслужба
                <br />
                та контакти
              </h2>
            </div>

            <div>
              <p>
                Для офіційних інформаційних запитів і комунікації з
                партією використовуйте контактні канали, оприлюднені на
                сайті.
              </p>

              <div className="hero-actions">
                <Link className="button" href="/contacts">
                  Контакти
                </Link>

                <Link className="button button-ghost" href="/documents">
                  Документи
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
