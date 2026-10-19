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

export default function Page() {
  return (
    <>
      <PageShell eyebrow="Організація" title="Команда">
        <p>
          Інформація про керівництво, статутні та інші офіційні органи ХДС
          публікується на підставі перевірених і актуальних даних.
        </p>
      </PageShell>

      <main>
        <section className="section container">
          <div className="section-intro">
            <div>
              <p className="eyebrow">Організаційна структура</p>

              <h2>
                Відповідальність
                <br />
                та повноваження
              </h2>
            </div>

            <div className="section-intro-copy">
              <p>
                Публічне представлення команди має чітко розрізняти
                персональний склад, посади, керівні органи та організаційні
                рівні партії.
              </p>

              <p>
                Інформація про конкретних осіб додається до цього розділу
                після перевірки посади, статусу та актуальності відповідних
                відомостей.
              </p>
            </div>
          </div>
        </section>

        <section className="institution-section">
          <div className="container institution-grid">
            <div>
              <p className="eyebrow eyebrow-light">Принцип публікації</p>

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
                У цьому розділі публікуються перевірені відомості про
                керівництво та склад органів партії. Кожна персональна
                позиція має відповідати актуальним офіційним даним.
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
              <p className="eyebrow">Організаційні рівні</p>

              <h2>Структура представлення</h2>
            </div>

            <p className="section-intro-copy">
              Організаційна структура представлена за рівнями, що дозволяє
              систематизувати інформацію про партійні органи та
              відповідальних осіб.
            </p>
          </div>

          <div className="values-grid">
            {organizationLevels.map((level) => (
              <article className="value-card" key={level.title}>
                <span className="pillar-number">{level.number}</span>

                <div>
                  <h3>{level.title}</h3>
                  <p>{level.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="institution-section leadership-section">
          <div className="container leadership-grid">
            <div className="leadership-portrait">
              <img
                src={`${process.env.NEXT_PUBLIC_CMS_URL?.replace(/\/$/, "") || "http://localhost:3002"}/api/media/file/IMG-20260711-WA0005~2.jpg`}
                alt="Петро-Андрій Власійчук — Голова Християнсько-Демократичного Союзу"
                width={600}
                height={800}
                style={{
                  display: "block",
                  width: "100%",
                  height: "auto",
                  borderRadius: "8px",
                }}
              />
            </div>

            <div className="leadership-content">
              <p className="eyebrow eyebrow-light">Керівництво партії</p>

              <h2>
                Петро-Андрій
                <br />
                Власійчук
              </h2>

              <p className="leadership-position">Голова партії</p>

              <p className="leadership-description">
                Петро-Андрій Власійчук — Голова
                Християнсько-Демократичного Союзу.
              </p>

              <Link className="text-link text-link-light" href="/contacts">
                Контакти →
              </Link>
            </div>
          </div>
        </section>
        <section className="section home-documents">
          <div className="container documents-callout">
            <div>
              <p className="eyebrow">Організація партії</p>

              <h2>
                Регіони
                <br />
                та документи
              </h2>
            </div>

            <div>
              <p>
                Інформація про територіальну структуру партії представлена
                в окремому розділі. Статутні та інші офіційні матеріали
                публікуються у розділі документів.
              </p>

              <div className="hero-actions">
                <Link className="button" href="/regions">
                  Регіони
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

