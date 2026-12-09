import Link from "next/link";
import { PageShell } from "../../components/page-shell";

const documentGroups = [
  {
    number: "01",
    title: "Статутні документи",
    text: "Офіційні документи, що визначають організаційні та правові засади діяльності Християнсько-Демократичного Союзу.",
  },
  {
    number: "02",
    title: "Програмні документи",
    text: "Матеріали, у яких викладено програмні принципи, політичні підходи та основні напрями діяльності ХДС.",
  },
  {
    number: "03",
    title: "Стратегічні матеріали",
    text: "Документи довгострокового характеру, присвячені стратегічним підходам і баченню розвитку.",
  },
  {
    number: "04",
    title: "Організаційні документи",
    text: "Оприлюднені матеріали, що стосуються організаційної діяльності та внутрішньої структури партії.",
  },
];

const publicationPrinciples = [
  {
    number: "01",
    title: "Офіційність",
    text: "У каталозі публікуються лише матеріали, статус і редакція яких підтверджені перед оприлюдненням.",
  },
  {
    number: "02",
    title: "Актуальна редакція",
    text: "Для документів, що можуть змінюватися, має бути зрозуміло, яка редакція є актуальною на момент перегляду.",
  },
  {
    number: "03",
    title: "Постійний доступ",
    text: "Кожен оприлюднений документ має отримати стабільне місце в каталозі та постійне посилання.",
  },
];

export const metadata = {
  title: "Документи",
  description:
    "Офіційні документи Християнсько-Демократичного Союзу: статутні, програмні, стратегічні та організаційні матеріали.",
};

export default function DocumentsPage() {
  return (
    <>
      <PageShell eyebrow="Офіційні матеріали" title="Документи">
        <p>
          Єдиний каталог оприлюднених документів
          Християнсько-Демократичного Союзу.
        </p>
      </PageShell>

      <main>
        <section className="section container">
          <div className="section-intro">
            <div>
              <p className="eyebrow">Офіційний каталог</p>

              <h2>
                Документи
                <br />
                ХДС
              </h2>
            </div>

            <div className="section-intro-copy">
              <p>
                Цей розділ формує єдину точку доступу до офіційно
                оприлюднених документів партії — від статутних і
                програмних матеріалів до стратегічних та організаційних
                документів.
              </p>

              <p>
                До каталогу не повинні потрапляти робочі, неперевірені
                або неофіційні редакції матеріалів.
              </p>
            </div>
          </div>

          <div className="document-list">
            {documentGroups.map((item) => (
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
              <p className="eyebrow eyebrow-light">Статус документа</p>

              <h2>
                Офіційність.
                <br />
                Редакція.
                <br />
                Доступ.
              </h2>
            </div>

            <div className="institution-text">
              <p>
                Публікація документа на офіційному сайті має
                супроводжуватися достатньою інформацією для його
                ідентифікації. Користувач повинен розуміти, який документ
                він переглядає та чи є оприлюднена редакція актуальною.
              </p>

              <Link className="text-link text-link-light" href="/about">
                Про ХДС →
              </Link>
            </div>
          </div>
        </section>

        <section className="section container">
          <div className="section-intro">
            <div>
              <p className="eyebrow">Категорії</p>

              <h2>
                Структура
                <br />
                каталогу
              </h2>
            </div>

            <p className="section-intro-copy">
              Каталог побудований за типами матеріалів. Така структура
              дозволяє відокремити установчі документи від програмних,
              стратегічних та організаційних матеріалів.
            </p>
          </div>

          <div className="values-grid">
            {documentGroups.map((item) => (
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
              <p className="eyebrow eyebrow-light">Публікація</p>

              <h2>
                Перевірено.
                <br />
                Систематизовано.
                <br />
                Доступно.
              </h2>
            </div>

            <div className="institution-text">
              <p>
                Перед розміщенням матеріалу в каталозі має бути
                підтверджено його статус і відповідну редакцію.
                Це дає змогу підтримувати документальний розділ як
                надійне джерело офіційних матеріалів ХДС.
              </p>

              <Link className="text-link text-link-light" href="/news">
                Інформаційний центр →
              </Link>
            </div>
          </div>
        </section>

        <section className="section container">
          <div className="section-intro">
            <div>
              <p className="eyebrow">Стандарт каталогу</p>

              <h2>
                Принципи
                <br />
                публікації
              </h2>
            </div>

            <p className="section-intro-copy">
              Документальний архів має залишатися зрозумілим і
              однозначним навіть після накопичення значної кількості
              матеріалів та появи нових редакцій документів.
            </p>
          </div>

          <div className="values-grid">
            {publicationPrinciples.map((item) => (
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
              <p className="eyebrow">Пов’язані розділи</p>

              <h2>
                Програма
                <br />
                та стратегія
              </h2>
            </div>

            <div>
              <p>
                Зміст програмних і стратегічних матеріалів представлено
                також у відповідних тематичних розділах офіційного сайту.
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