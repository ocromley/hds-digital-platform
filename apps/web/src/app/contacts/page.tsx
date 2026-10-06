import Link from "next/link";
import { PageShell } from "../../components/page-shell";

const contactDirections = [
  {
    number: "01",
    title: "Загальні звернення",
    text: "Офіційний канал для загальних звернень, запитів та організаційної комунікації з Християнсько-Демократичним Союзом.",
  },
  {
    number: "02",
    title: "Пресслужба",
    text: "Контактний напрям для журналістів, редакцій, інформаційних запитів та комунікації з медіа.",
  },
  {
    number: "03",
    title: "Регіональні контакти",
    text: "Контактна інформація регіональних організацій публікуватиметься після перевірки та підтвердження відповідних даних.",
  },
];

const contactPrinciples = [
  {
    number: "01",
    title: "Перевірені дані",
    text: "На офіційному сайті публікуються лише актуальні контактні дані, статус яких підтверджено.",
  },
  {
    number: "02",
    title: "Зрозумілий адресат",
    text: "Кожен контактний канал має чітко визначати тип звернення та відповідний напрям комунікації.",
  },
  {
    number: "03",
    title: "Захист інформації",
    text: "Обробка звернень і контактних даних має здійснюватися відповідно до встановлених правил конфіденційності та захисту інформації.",
  },
];

export const metadata = {
  title: "Контакти",
  description:
    "Офіційні канали зв’язку з Християнсько-Демократичним Союзом: загальні звернення, пресслужба та перевірені контакти регіональних організацій.",
};

export default function ContactsPage() {
  return (
    <>
      <PageShell eyebrow="Зв’язок" title="Контакти">
        <p>
          Офіційні канали зв’язку з Християнсько-Демократичним Союзом.
          Контактні дані публікуються після їх перевірки та підтвердження.
        </p>
      </PageShell>

      <main>
        <section className="section container">
          <div className="section-intro">
            <div>
              <p className="eyebrow">Зв’язок із ХДС</p>

              <h2>
                Офіційні
                <br />
                контакти
              </h2>
            </div>

            <div className="section-intro-copy">
              <p>
                Цей розділ призначений для офіційної комунікації з
                партією, її інформаційним центром та регіональними
                організаціями.
              </p>

              <p>
                Адреси, телефони, електронна пошта та інші контактні
                реквізити будуть оприлюднюватися лише після перевірки
                актуальності відповідних даних.
              </p>
            </div>
          </div>

          <div className="values-grid">
            {contactDirections.map((item) => (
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
              <p className="eyebrow eyebrow-light">Офіційний зв’язок</p>

              <h2>
                Партія.
                <br />
                Пресслужба.
                <br />
                Регіони.
              </h2>
            </div>

            <div className="institution-text">
              <p>
                Контактна система сайту має розділяти загальні звернення,
                комунікацію з медіа та регіональні контакти. Це дозволяє
                спрямовувати повідомлення до відповідного організаційного
                напряму.
              </p>

              <Link className="text-link text-link-light" href="/regions">
                Регіони →
              </Link>
            </div>
          </div>
        </section>

        <section className="section container">
          <div className="section-intro">
            <div>
              <p className="eyebrow">Контактні дані</p>

              <h2>
                Перевірена
                <br />
                інформація
              </h2>
            </div>

            <div className="section-intro-copy">
              <p>
                До офіційного запуску ми не розміщуємо непідтверджені
                адреси, телефони або електронні адреси.
              </p>

              <p>
                Після верифікації тут буде оприлюднено актуальні
                контактні реквізити та, за потреби, форму електронного
                звернення.
              </p>
            </div>
          </div>

          <div className="document-list">
            <div className="document-row">
              <span>01</span>
              <h2>Центральний офіс</h2>
              <p>Контактні дані буде додано після перевірки.</p>
            </div>

            <div className="document-row">
              <span>02</span>
              <h2>Пресслужба</h2>
              <p>Контактні дані буде додано після перевірки.</p>
            </div>

            <div className="document-row">
              <span>03</span>
              <h2>Регіональні організації</h2>
              <p>Перевірені контакти публікуватимуться в регіональному розділі.</p>
            </div>
          </div>
        </section>

        <section className="institution-section">
          <div className="container institution-grid">
            <div>
              <p className="eyebrow eyebrow-light">Комунікація</p>

              <h2>
                Перевірено.
                <br />
                Зрозуміло.
                <br />
                Захищено.
              </h2>
            </div>

            <div className="institution-text">
              <p>
                Офіційна контактна сторінка має забезпечувати не лише
                зручний зв’язок, а й зрозумілий статус контактних даних
                та належне ставлення до інформації, яку користувач
                передає через сайт.
              </p>

              <Link className="text-link text-link-light" href="/privacy">
                Конфіденційність →
              </Link>
            </div>
          </div>
        </section>

        <section className="section container">
          <div className="section-intro">
            <div>
              <p className="eyebrow">Стандарт комунікації</p>

              <h2>
                Принципи
                <br />
                зв’язку
              </h2>
            </div>

            <p className="section-intro-copy">
              Контактний розділ має залишатися надійною точкою входу для
              громадян, медіа та організацій, які звертаються до ХДС.
            </p>
          </div>

          <div className="values-grid">
            {contactPrinciples.map((item) => (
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
              <p className="eyebrow">Інформаційний центр</p>

              <h2>
                Новини
                <br />
                та документи
              </h2>
            </div>

            <div>
              <p>
                Офіційні повідомлення та оприлюднені матеріали доступні
                у відповідних інформаційних розділах сайту.
              </p>

              <div className="hero-actions">
                <Link className="button" href="/news">
                  Новини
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