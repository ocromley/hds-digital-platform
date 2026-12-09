import Link from "next/link";
import { PageShell } from "../../components/page-shell";

const participationDirections = [
  {
    number: "01",
    title: "Дізнатися більше",
    text: "Ознайомтеся з цінностями, програмними принципами та стратегічними матеріалами Християнсько-Демократичного Союзу.",
  },
  {
    number: "02",
    title: "Зв’язатися з ХДС",
    text: "Для запитань щодо участі та організаційної діяльності використовуйте офіційні контактні канали партії.",
  },
  {
    number: "03",
    title: "Регіональна участь",
    text: "Інформація про регіональні організації та перевірені контактні дані публікуватиметься у відповідному розділі сайту.",
  },
];

const participationPrinciples = [
  {
    number: "01",
    title: "Свідоме рішення",
    text: "Перед зверненням щодо участі важливо ознайомитися з цінностями, програмними документами та організаційними засадами ХДС.",
  },
  {
    number: "02",
    title: "Офіційна процедура",
    text: "Формальні питання членства мають вирішуватися відповідно до чинних офіційних документів та встановленої партією процедури.",
  },
  {
    number: "03",
    title: "Захист даних",
    text: "Персональні дані, передані через цифрові канали, мають оброблятися відповідно до правил конфіденційності та захисту інформації.",
  },
];

export const metadata = {
  title: "Приєднатися",
  description:
    "Інформація про участь у діяльності Християнсько-Демократичного Союзу, офіційні канали звернення та організаційні засади участі.",
};

export default function JoinPage() {
  return (
    <>
      <PageShell eyebrow="Участь" title="Приєднатися">
        <p>
          Інформація для тих, хто хоче дізнатися більше про можливості
          участі в діяльності Християнсько-Демократичного Союзу.
        </p>
      </PageShell>

      <main>
        <section className="section container">
          <div className="section-intro">
            <div>
              <p className="eyebrow">Участь</p>

              <h2>
                Від знайомства
                <br />
                до звернення
              </h2>
            </div>

            <div className="section-intro-copy">
              <p>
                Перший крок — ознайомитися з цінностями, програмними
                принципами, стратегічними матеріалами та організаційною
                структурою ХДС.
              </p>

              <p>
                Якщо після цього у вас залишаються запитання щодо
                можливостей участі, використовуйте офіційні контактні
                канали партії.
              </p>
            </div>
          </div>

          <div className="values-grid">
            {participationDirections.map((item) => (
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
              <p className="eyebrow eyebrow-light">Перед рішенням</p>

              <h2>
                Цінності.
                <br />
                Програма.
                <br />
                Відповідальність.
              </h2>
            </div>

            <div className="institution-text">
              <p>
                Участь у політичній організації передбачає усвідомлене
                ставлення до її принципів, документів та правил.
                Тому сайт насамперед надає доступ до інформації,
                необхідної для такого рішення.
              </p>

              <Link className="text-link text-link-light" href="/values">
                Цінності ХДС →
              </Link>
            </div>
          </div>
        </section>

        <section className="section container">
          <div className="section-intro">
            <div>
              <p className="eyebrow">Як почати</p>

              <h2>
                Інформація
                <br />
                та зв’язок
              </h2>
            </div>

            <p className="section-intro-copy">
              На цьому етапі сайт не підміняє встановлену процедуру
              набуття членства. Він забезпечує доступ до офіційної
              інформації та каналів зв’язку.
            </p>
          </div>

          <div className="document-list">
            <div className="document-row">
              <span>01</span>
              <h2>Ознайомитися з цінностями</h2>
              <p>
                Базові принципи, на яких побудована політична та
                організаційна діяльність ХДС.
              </p>
            </div>

            <div className="document-row">
              <span>02</span>
              <h2>Прочитати програму</h2>
              <p>
                Програмні підходи та основні напрями, представлені
                у відповідному розділі сайту.
              </p>
            </div>

            <div className="document-row">
              <span>03</span>
              <h2>Звернутися до ХДС</h2>
              <p>
                Для уточнення питань щодо участі використовуйте
                перевірені контактні канали.
              </p>
            </div>
          </div>
        </section>

        <section className="institution-section">
          <div className="container institution-grid">
            <div>
              <p className="eyebrow eyebrow-light">Важливо</p>

              <h2>
                Звернення
                <br />
                не дорівнює
                <br />
                членству.
              </h2>
            </div>

            <div className="institution-text">
              <p>
                Надсилання електронного звернення або контактної форми
                саме по собі не означає автоматичного набуття членства
                в партії. Формальна процедура визначається офіційними
                документами та встановленими правилами ХДС.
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
              <p className="eyebrow">Принципи участі</p>

              <h2>
                Усвідомлено.
                <br />
                Офіційно.
                <br />
                Відповідально.
              </h2>
            </div>

            <p className="section-intro-copy">
              Цифровий сервіс має допомагати людині отримати інформацію
              та встановити контакт із партією, не створюючи хибного
              враження про автоматичне оформлення членства.
            </p>
          </div>

          <div className="values-grid">
            {participationPrinciples.map((item) => (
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
              <p className="eyebrow">Наступний крок</p>

              <h2>
                Документи
                <br />
                та контакти
              </h2>
            </div>

            <div>
              <p>
                Ознайомтеся з офіційними матеріалами ХДС або скористайтеся
                контактним розділом для отримання додаткової інформації.
              </p>

              <div className="hero-actions">
                <Link className="button" href="/documents">
                  Документи
                </Link>

                <Link className="button button-ghost" href="/contacts">
                  Контакти
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}