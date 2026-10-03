import Link from "next/link";

const pillars = [
  {
    number: "01",
    title: "Цінності",
    text: "Основні принципи та ціннісні засади Християнсько-Демократичного Союзу.",
    href: "/values",
  },
  {
    number: "02",
    title: "Програма",
    text: "Програмні документи, пріоритети та основні напрями діяльності ХДС.",
    href: "/program",
  },
  {
    number: "03",
    title: "Стратегія",
    text: "Стратегічні документи та довгострокове бачення розвитку України.",
    href: "/strategy",
  },
  {
    number: "04",
    title: "Регіони",
    text: "Інформація про територіальну структуру та регіональні організації.",
    href: "/regions",
  },
];

export default function HomePage() {
  return (
    <main>
      <section className="home-hero">
        <div className="container home-hero-grid">
          <div className="home-hero-content">
            <p className="eyebrow">Офіційний вебсайт</p>

            <h1>
              Християнсько-
              <br />
              Демократичний Союз
            </h1>

            <p className="home-hero-lead">
              Офіційна інформація про ХДС, програмні засади, стратегічні
              документи, керівні органи, регіональну структуру та діяльність
              партії.
            </p>

            <div className="hero-actions">
              <Link className="button" href="/about">
                Про ХДС
              </Link>

              <Link className="button button-ghost" href="/documents">
                Офіційні документи
              </Link>
            </div>
          </div>

          <aside className="institution-card">
            <div className="institution-mark">ХДС</div>

            <div className="institution-copy">
              <p className="institution-label">
                Християнсько-Демократичний Союз
              </p>

              <p>
                Гідність людини · відповідальність · солідарність ·
                субсидіарність · верховенство права
              </p>
            </div>

            <Link className="institution-link" href="/values">
              Наші цінності →
            </Link>
          </aside>
        </div>

        <div className="container hero-index">
          <span>ХДС</span>
          <span>Україна</span>
          <span>Офіційний інформаційний ресурс</span>
        </div>
      </section>

      <section className="section container">
        <div className="section-intro">
          <div>
            <p className="eyebrow">Християнська демократія</p>
            <h2>Принципи. Програма. Відповідальність.</h2>
          </div>

          <p className="section-intro-copy">
            У цьому розділі зібрано основну інформацію про політичні та
            організаційні засади ХДС, офіційні документи й структуру партії.
          </p>
        </div>

        <div className="pillar-grid">
          {pillars.map((pillar) => (
            <Link className="pillar-card" href={pillar.href} key={pillar.title}>
              <span className="pillar-number">{pillar.number}</span>

              <div>
                <h3>{pillar.title}</h3>
                <p>{pillar.text}</p>
              </div>

              <span className="pillar-arrow" aria-hidden="true">
                →
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="institution-section">
        <div className="container institution-grid">
          <div>
            <p className="eyebrow eyebrow-light">Про організацію</p>

            <h2>
              Християнська демократія
              <br />
              як політична традиція
            </h2>
          </div>

          <div className="institution-text">
            <p>
              Християнсько-Демократичний Союз представляє власні програмні
              документи, цінності, структуру та інформацію про діяльність у
              відкритому й систематизованому форматі.
            </p>

            <Link className="text-link text-link-light" href="/about">
              Детальніше про ХДС →
            </Link>
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="section-intro">
          <div>
            <p className="eyebrow">Інформаційний центр</p>
            <h2>Новини та офіційні матеріали</h2>
          </div>

          <Link className="text-link" href="/news">
            Усі новини →
          </Link>
        </div>

        <div className="information-grid">
          <article className="information-feature">
            <p className="information-meta">ХДС · Офіційна інформація</p>

            <h3>Новини та повідомлення</h3>

            <p>
              Офіційні повідомлення, інформація про діяльність організації,
              події та оприлюднені матеріали.
            </p>

            <Link className="text-link" href="/news">
              Перейти до новин →
            </Link>
          </article>

          <article className="information-card">
            <p className="information-meta">Документи</p>

            <h3>Єдиний центр документів</h3>

            <p>
              Статутні, програмні, стратегічні та інші офіційно оприлюднені
              матеріали ХДС.
            </p>

            <Link className="text-link" href="/documents">
              Відкрити документи →
            </Link>
          </article>

          <article className="information-card">
            <p className="information-meta">Регіони</p>

            <h3>Територіальна структура</h3>

            <p>
              Інформація про регіональну присутність та організаційну
              структуру ХДС.
            </p>

            <Link className="text-link" href="/regions">
              Перейти до регіонів →
            </Link>
          </article>
        </div>
      </section>

      <section className="section home-documents">
        <div className="container documents-callout">
          <div>
            <p className="eyebrow">Відкритість</p>
            <h2>Офіційні документи ХДС</h2>
          </div>

          <div>
            <p>
              Документи публікуються у структурованому розділі для зручного
              пошуку та доступу до актуальних редакцій.
            </p>

            <Link className="button" href="/documents">
              Переглянути документи
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}