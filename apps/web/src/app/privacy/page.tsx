import Link from "next/link";
import { PageShell } from "../../components/page-shell";

const privacyPrinciples = [
  {
    number: "01",
    title: "Прозорість",
    text: "Користувач має розуміти, які персональні дані можуть оброблятися через цифрові сервіси сайту та з якою метою.",
  },
  {
    number: "02",
    title: "Необхідність",
    text: "Через форми та сервіси сайту мають запитуватися лише ті дані, які необхідні для відповідного звернення або функції.",
  },
  {
    number: "03",
    title: "Захист",
    text: "Організаційні та технічні заходи мають бути спрямовані на належний захист інформації, що передається через сайт.",
  },
];

const informationSections = [
  {
    number: "01",
    title: "Які дані можуть оброблятися",
    text: "Перелік категорій персональних даних має визначатися відповідно до фактичних форм, сервісів і функцій, доступних на сайті.",
  },
  {
    number: "02",
    title: "Для чого використовуються дані",
    text: "Мета обробки має бути визначена для кожного цифрового сервісу окремо та повідомлена користувачеві до передання даних.",
  },
  {
    number: "03",
    title: "Зберігання та захист",
    text: "Правила зберігання, доступу та захисту мають відповідати характеру даних і фактичній технічній архітектурі платформи.",
  },
  {
    number: "04",
    title: "Звернення щодо персональних даних",
    text: "Офіційний контактний канал для відповідних звернень буде зазначено після затвердження контактних та юридичних реквізитів.",
  },
];

export const metadata = {
  title: "Захист персональних даних",
  description:
    "Інформація про принципи обробки, використання та захисту персональних даних у цифрових сервісах Християнсько-Демократичного Союзу.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageShell
        eyebrow="Правова інформація"
        title="Захист персональних даних"
      >
        <p>
          Інформація про принципи обробки та захисту персональних даних
          у цифрових сервісах Християнсько-Демократичного Союзу.
        </p>
      </PageShell>

      <main>
        <section className="section container">
          <div className="section-intro">
            <div>
              <p className="eyebrow">Приватність</p>

              <h2>
                Дані
                <br />
                та відповідальність
              </h2>
            </div>

            <div className="section-intro-copy">
              <p>
                Цифрові сервіси мають бути побудовані так, щоб користувач
                розумів, коли він передає персональні дані, для чого вони
                потрібні та як використовуються.
              </p>

              <p>
                Остаточні умови обробки даних мають відповідати фактичним
                функціям сайту, підключеним сервісам та затвердженим
                юридичним і організаційним процедурам.
              </p>
            </div>
          </div>

          <div className="values-grid">
            {privacyPrinciples.map((item) => (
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
              <p className="eyebrow eyebrow-light">Основний принцип</p>

              <h2>
                Прозорість.
                <br />
                Необхідність.
                <br />
                Захист.
              </h2>
            </div>

            <div className="institution-text">
              <p>
                Збір персональних даних не повинен бути самоціллю.
                Кожна форма або цифровий сервіс мають запитувати лише
                інформацію, необхідну для визначеної функції, та
                зрозуміло пояснювати користувачеві її призначення.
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
              <p className="eyebrow">Інформація для користувача</p>

              <h2>
                Що має бути
                <br />
                визначено
              </h2>
            </div>

            <p className="section-intro-copy">
              Перед запуском сервісів, що передбачають передання
              персональних даних, для кожного з них мають бути визначені
              відповідні правила обробки інформації.
            </p>
          </div>

          <div className="document-list">
            {informationSections.map((item) => (
              <div className="document-row" key={item.title}>
                <span>{item.number}</span>

                <h2>{item.title}</h2>

                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="institution-section">
          <div className="container institution-grid">
            <div>
              <p className="eyebrow eyebrow-light">Цифрові сервіси</p>

              <h2>
                Форми.
                <br />
                Кабінет.
                <br />
                Платформа.
              </h2>
            </div>

            <div className="institution-text">
              <p>
                Вимоги до приватності мають враховувати не лише
                інформаційні сторінки сайту, а й майбутні електронні
                форми, персональний кабінет та інші функції цифрової
                платформи, якщо вони передбачатимуть обробку
                персональних даних.
              </p>

              <Link className="text-link text-link-light" href="/join">
                Участь →
              </Link>
            </div>
          </div>
        </section>

        <section className="section container">
          <div className="section-intro">
            <div>
              <p className="eyebrow">Перед запуском</p>

              <h2>
                Правила мають
                <br />
                відповідати системі
              </h2>
            </div>

            <div className="section-intro-copy">
              <p>
                Остаточне повідомлення про обробку персональних даних
                має бути сформоване після визначення реальних форм,
                категорій даних, технічних сервісів та відповідальних
                організаційних процедур.
              </p>

              <p>
                Це дозволить уникнути декларативної політики, яка не
                відповідає фактичній роботі цифрової платформи.
              </p>
            </div>
          </div>
        </section>

        <section className="section home-documents">
          <div className="container documents-callout">
            <div>
              <p className="eyebrow">Пов’язані розділи</p>

              <h2>
                Контакти
                <br />
                та документи
              </h2>
            </div>

            <div>
              <p>
                Офіційні контактні канали та оприлюднені документи
                доступні у відповідних розділах сайту.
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