import Link from "next/link";
import { PageShell } from "../../components/page-shell";

const organizationLevels = [
  {
    number: "01",
    title: "Національний рівень",
    text: "Загальнонаціональна структура партії забезпечує координацію організаційної роботи та взаємодію з регіональними партійними структурами.",
  },
  {
    number: "02",
    title: "Регіональний рівень",
    text: "Регіональне представлення охоплює відповідні територіальні партійні організації. Публічна інформація про них розміщується після перевірки актуальності даних.",
  },
  {
    number: "03",
    title: "Місцевий рівень",
    text: "Місцеві організаційні структури забезпечують роботу партії на рівні територіальних громад відповідно до статутних документів та внутрішніх процедур.",
  },
];

const publicationPrinciples = [
  {
    number: "01",
    title: "Перевірені дані",
    text: "На публічній сторінці розміщується лише інформація, актуальність якої підтверджена.",
  },
  {
    number: "02",
    title: "Офіційні контакти",
    text: "Контактні дані регіональних структур публікуються лише як офіційні канали комунікації.",
  },
  {
    number: "03",
    title: "Захист персональних даних",
    text: "Внутрішні відомості про членів партії та інші непублічні персональні дані на відкритій карті не відображаються.",
  },
];

export const metadata = {
  title: "Регіони",
  description:
    "Інформація про територіальну структуру Християнсько-Демократичного Союзу, регіональні організації та роботу на рівні громад.",
};

export default function RegionsPage() {
  return (
    <>
      <PageShell eyebrow="Територіальна структура" title="Регіони">
        <p>
          Регіональна мережа є організаційною основою присутності партії в
          областях і територіальних громадах України. Публічна інформація
          про регіональні структури розміщується після перевірки її
          актуальності.
        </p>
      </PageShell>

      <main>
        <section className="section container">
          <div className="section-intro">
            <div>
              <p className="eyebrow">Територіальна організація</p>

              <h2>
                Національний рівень.
                <br />
                Регіони. Громади.
              </h2>
            </div>

            <div className="section-intro-copy">
              <p>
                Територіальна структура дає змогу системно представляти
                організаційну присутність ХДС у різних частинах України та
                забезпечувати зв’язок між загальнонаціональним,
                регіональним і місцевим рівнями.
              </p>

              <p>
                Цей розділ поступово наповнюватиметься перевіреною
                інформацією про регіональні партійні структури, їхні
                офіційні контакти та публічну діяльність.
              </p>
            </div>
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

        <section className="institution-section">
          <div className="container institution-grid">
            <div>
              <p className="eyebrow eyebrow-light">Регіональна мережа</p>

              <h2>
                Україна.
                <br />
                Області.
                <br />
                Громади.
              </h2>
            </div>

            <div className="institution-text">
              <p>
                Регіональна структура має бути представлена як єдина
                організаційна система — від загальнонаціонального рівня до
                місцевих партійних структур.
              </p>

              <p>
                Інформація про конкретну територіальну організацію
                публікується після підтвердження її актуального статусу та
                офіційних контактних даних.
              </p>

              <Link className="text-link text-link-light" href="/team">
                Команда та структура →
              </Link>
            </div>
          </div>
        </section>

        <section className="section container">
          <div className="section-intro">
            <div>
              <p className="eyebrow">Карта України</p>

              <h2>
                Інтерактивна
                <br />
                регіональна карта
              </h2>
            </div>

            <div className="section-intro-copy">
              <p>
                Карта стане навігаційним інструментом для переходу до
                публічної інформації про регіональні структури ХДС.
              </p>

              <p>
                На наступному етапі цей блок може бути підключений до
                геопросторового модуля та бази перевірених регіональних
                даних.
              </p>
            </div>
          </div>

          <div className="map-placeholder">
            <div className="map-symbol" aria-hidden="true">
              UA
            </div>

            <div>
              <p className="eyebrow">GIS module</p>

              <h2>Інтерактивна карта України</h2>

              <p>
                Після підключення геопросторового шару користувач зможе
                обирати регіон і переходити до відповідної публічної
                сторінки. Непублічні персональні дані членів партії на
                карті не відображатимуться.
              </p>
            </div>
          </div>
        </section>

        <section className="institution-section">
          <div className="container institution-grid">
            <div>
              <p className="eyebrow eyebrow-light">Публічні дані</p>

              <h2>
                Точність.
                <br />
                Актуальність.
                <br />
                Відповідальність.
              </h2>
            </div>

            <div className="institution-text">
              <p>
                Регіональний розділ має бути джерелом офіційної, а не
                довідкової або неперевіреної інформації. Тому публікація
                відомостей відбувається після їхньої верифікації.
              </p>

              <Link className="text-link text-link-light" href="/privacy">
                Захист персональних даних →
              </Link>
            </div>
          </div>
        </section>

        <section className="section container">
          <div className="section-intro">
            <div>
              <p className="eyebrow">Принципи публікації</p>

              <h2>
                Що відображається
                <br />
                на сайті
              </h2>
            </div>

            <p className="section-intro-copy">
              Відкритість регіональної структури поєднується з вимогами до
              достовірності інформації та захисту непублічних даних.
            </p>
          </div>

          <div className="values-grid">
            {publicationPrinciples.map((principle) => (
              <article className="value-card" key={principle.title}>
                <span className="pillar-number">{principle.number}</span>

                <div>
                  <h3>{principle.title}</h3>
                  <p>{principle.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section home-documents">
          <div className="container documents-callout">
            <div>
              <p className="eyebrow">Зв’язок із партією</p>

              <h2>
                Контакти
                <br />
                та документи
              </h2>
            </div>

            <div>
              <p>
                Для офіційної комунікації використовуйте контактні канали
                партії. Статутні та інші офіційні матеріали розміщуються в
                окремому розділі документів.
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