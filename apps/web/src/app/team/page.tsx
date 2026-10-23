
import { getLeadership } from "../../lib/leadership";
import Link from "next/link";
import { PageShell } from "../../components/page-shell";

export const metadata = {
  title: "Команда",
  description:
    "Інформація про керівництво, статутні органи та організаційну структуру Християнсько-Демократичного Союзу на центральному, регіональному та місцевому рівнях.",
};

const organizationLevels = [
  {
    number: "01",
    title: "Центральний рівень",
    text: "Керівні та інші статутні органи партії загальнонаціонального рівня. Персональний склад і посади публікуються після перевірки актуальності відповідних даних.",
  },
  {
    number: "02",
    title: "Регіональний рівень",
    text: "Обласні та інші регіональні партійні організації. Публічна інформація про структуру й відповідальних осіб має відповідати актуальним офіційним даним.",
  },
  {
    number: "03",
    title: "Місцевий рівень",
    text: "Місцеві партійні організації та організаційні структури, що діють відповідно до статутних документів і внутрішніх процедур партії.",
  },
];

export default async function Page() {
  // Отримуємо опубліковані записи з Payload CMS.
  const leadership = await getLeadership();

  // Знаходимо Голову партії за посадою.
 
const chairman = leadership.find((member) => {
  const position = member.position
    ?.trim()
    .toLocaleLowerCase("uk-UA");

  return (
    position === "голова партії" ||
    position ===
      "голова християнсько-демократичного союзу"
  );
});


  // Отримуємо URL фотографії з Payload CMS.
  const chairmanPhoto =
    chairman?.photo &&
    typeof chairman.photo === "object" &&
    chairman.photo.url
      ? chairman.photo.url
      : null;

  const chairmanPhotoAlt =
    chairman?.photo &&
    typeof chairman.photo === "object" &&
    chairman.photo.alt
      ? chairman.photo.alt
      : chairman
        ? `Портрет: ${chairman.name}`
        : "";

  return (
    <>
      <PageShell eyebrow="Організація" title="Команда">
        <p>
          Інформація про керівництво, статутні та інші
          офіційні органи ХДС публікується на підставі
          перевірених і актуальних даних.
        </p>
      </PageShell>

      <main>
        {/* ВСТУПНИЙ БЛОК */}

        <section className="section container">
          <div className="section-intro">
            <div>
              <p className="eyebrow">
                Організаційна структура
              </p>

              <h2>
                Відповідальність
                <br />
                та повноваження
              </h2>
            </div>

            <div className="section-intro-copy">
              <p>
                Публічне представлення команди має чітко
                розрізняти персональний склад, посади,
                керівні органи та організаційні рівні партії.
              </p>

              <p>
                Інформація про конкретних осіб додається
                до цього розділу після перевірки посади,
                статусу та актуальності відповідних відомостей.
              </p>
            </div>
          </div>
        </section>

        {/* ПРИНЦИПИ ПУБЛІКАЦІЇ */}

        <section className="institution-section">
          <div className="container institution-grid">
            <div>
              <p className="eyebrow eyebrow-light">
                Принцип публікації
              </p>

              <h2>
                Офіційність.
                <br />
                Актуальність.
                <br />
                Верифікація.
              </h2>
            </div>

            <div className="institution-text">
              <p>
                У цьому розділі публікуються перевірені
                відомості про керівництво та склад органів
                партії. Кожна персональна позиція має
                відповідати актуальним офіційним даним.
              </p>

              <Link
                className="text-link text-link-light"
                href="/documents"
              >
                Офіційні документи →
              </Link>
            </div>
          </div>
        </section>

        {/* ОРГАНІЗАЦІЙНІ РІВНІ */}

        <section className="section container">
          <div className="section-intro">
            <div>
              <p className="eyebrow">
                Організаційні рівні
              </p>

              <h2>Структура представлення</h2>
            </div>

            <p className="section-intro-copy">
              Організаційна структура представлена
              за рівнями, що дозволяє систематизувати
              інформацію про партійні органи та
              відповідальних осіб.
            </p>
          </div>

          <div className="values-grid">
            {organizationLevels.map((level) => (
              <article
                className="value-card"
                key={level.number}
              >
                <span className="pillar-number">
                  {level.number}
                </span>

                <div>
                  <h3>{level.title}</h3>
                  <p>{level.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* КЕРІВНИЦТВО ПАРТІЇ — PAYLOAD CMS */}

        {chairman && (
          <section className="institution-section leadership-section">
            <div className="container leadership-grid">
              <div className="leadership-portrait">
                {chairmanPhoto ? (
                  <img
                    src={chairmanPhoto}
                    alt={chairmanPhotoAlt}
                    width={600}
                    height={800}
                    style={{
                      display: "block",
                      width: "100%",
                      height: "auto",
                      borderRadius: "8px",
                    }}
                  />
                ) : (
                  <div
                    className="leadership-photo-placeholder"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      minHeight: "360px",
                      padding: "24px",
                      textAlign: "center",
                    }}
                  >
                    Фотографія готується до публікації
                  </div>
                )}
              </div>

              <div className="leadership-content">
                <p className="eyebrow eyebrow-light">
                  Керівництво партії
                </p>

                <h2>{chairman.name}</h2>

                <p className="leadership-position">
                  {chairman.position}
                </p>

                {chairman.biography && (
                  <p className="leadership-description">
                    {chairman.biography}
                  </p>
                )}

                <Link
                  className="text-link text-link-light"
                  href="/contacts"
                >
                  Контакти →
                </Link>
              </div>
            </div>
          </section>
        )}

        {/* РЕГІОНИ ТА ДОКУМЕНТИ */}

        <section className="section home-documents">
          <div className="container documents-callout">
            <div>
              <p className="eyebrow">
                Організація партії
              </p>

              <h2>
                Регіони
                <br />
                та документи
              </h2>
            </div>

            <div>
              <p>
                Інформація про територіальну структуру
                партії представлена в окремому розділі.
                Статутні та інші офіційні матеріали
                публікуються у розділі документів.
              </p>

              <div className="hero-actions">
                <Link
                  className="button"
                  href="/regions"
                >
                  Регіони
                </Link>

                <Link
                  className="button button-ghost"
                  href="/documents"
                >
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
