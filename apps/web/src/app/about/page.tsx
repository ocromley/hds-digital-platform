import Link from "next/link";
import { PageShell } from "../../components/page-shell";

export const metadata = {
  title: "Про ХДС",
  description:
    "Про Християнсько-Демократичний Союз: засади християнської демократії, цінності, організаційна структура, програма та стратегічні документи.",
};

const principles = [
  {
    number: "01",
    title: "Гідність людини",
    text: "Людина, її гідність, свобода та відповідальність є вихідною точкою християнсько-демократичного світогляду.",
  },
  {
    number: "02",
    title: "Солідарність",
    text: "Суспільна взаємодія передбачає відповідальність одне за одного, підтримку громад і спільну працю заради суспільного блага.",
  },
  {
    number: "03",
    title: "Субсидіарність",
    text: "Рішення мають ухвалюватися на тому рівні, який є найближчим до людини та спроможним ефективно виконати відповідне завдання.",
  },
  {
    number: "04",
    title: "Верховенство права",
    text: "Державні інституції, політичні організації та громадяни діють у межах права, із повагою до демократичних процедур.",
  },
];

const structure = [
  {
    title: "Керівні органи",
    text: "Інформація про центральні керівні та статутні органи партії.",
    href: "/team",
  },
  {
    title: "Регіональна структура",
    text: "Інформація про територіальну організацію та регіональну присутність ХДС.",
    href: "/regions",
  },
  {
    title: "Офіційні документи",
    text: "Програмні, стратегічні, статутні та інші оприлюднені матеріали.",
    href: "/documents",
  },
];

export default function Page() {
  return (
    <>
      <PageShell eyebrow="Про партію" title="Про ХДС">
        <p>
          Християнсько-Демократичний Союз — політична партія України. Цей
          розділ містить офіційну інформацію про партію, її засади,
          організаційну структуру та діяльність.
        </p>
      </PageShell>

      <main>
        <section className="section container">
          <div className="section-intro">
            <div>
              <p className="eyebrow">Хто ми</p>
              <h2>Християнська демократія як політична традиція</h2>
            </div>

            <div className="section-intro-copy">
              <p>
                ХДС розглядає християнську демократію як політичну традицію,
                що поєднує повагу до гідності людини, особисту свободу та
                відповідальність, солідарність, субсидіарність і верховенство
                права.
              </p>

              <p>
                Офіційний вебсайт систематизує інформацію про програмні
                засади партії, її документи, органи, регіональну структуру та
                публічну діяльність.
              </p>
            </div>
          </div>
        </section>

        <section className="institution-section">
          <div className="container institution-grid">
            <div>
              <p className="eyebrow eyebrow-light">Наші засади</p>
              <h2>
                Людина.
                <br />
                Відповідальність.
                <br />
                Спільнота.
              </h2>
            </div>

            <div className="institution-text">
              <p>
                Християнсько-демократичний підхід виходить із цінності
                людської особистості та відповідальності людини перед
                суспільством, державою і майбутніми поколіннями.
              </p>

              <Link className="text-link text-link-light" href="/values">
                Детальніше про цінності →
              </Link>
            </div>
          </div>
        </section>

        <section className="section container">
          <div className="section-intro">
            <div>
              <p className="eyebrow">Основні принципи</p>
              <h2>Ціннісна основа</h2>
            </div>

            <p className="section-intro-copy">
              Базові поняття, через які на сайті представлено
              християнсько-демократичний підхід ХДС.
            </p>
          </div>

          <div className="pillar-grid">
            {principles.map((principle) => (
              <article className="pillar-card" key={principle.title}>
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
          <div className="container">
            <div className="section-intro">
              <div>
                <p className="eyebrow">Організація</p>
                <h2>Структура та офіційна інформація</h2>
              </div>

              <p className="section-intro-copy">
                Основні розділи для ознайомлення з організаційною структурою
                та офіційними матеріалами ХДС.
              </p>
            </div>

            <div className="information-grid">
              {structure.map((item) => (
                <article className="information-card" key={item.title}>
                  <p className="information-meta">ХДС</p>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>

                  <Link className="text-link" href={item.href}>
                    Детальніше →
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section container">
          <div className="documents-callout">
            <div>
              <p className="eyebrow">Програмні засади</p>
              <h2>Програма та стратегічні документи</h2>
            </div>

            <div>
              <p>
                Окремі розділи сайту містять програмні та стратегічні
                матеріали, оприлюднені Християнсько-Демократичним Союзом.
              </p>

              <div className="hero-actions">
                <Link className="button" href="/program">
                  Програма
                </Link>

                <Link className="button button-ghost" href="/strategy">
                  Стратегія
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}