import Link from "next/link";
import { PageShell } from "../../components/page-shell";

export const metadata = {
  title: "Програма",
  description:
    "Програмні напрями Християнсько-Демократичного Союзу: людина і суспільство, держава і право, економіка, громади, безпека та європейський розвиток України.",
};

const programDirections = [
  {
    number: "01",
    title: "Людина і суспільство",
    text: "Права і гідність людини, відповідальність, родина, освіта, культура, соціальна солідарність та умови для розвитку особистості й спільнот.",
  },
  {
    number: "02",
    title: "Держава і право",
    text: "Верховенство права, спроможні державні інституції, відповідальне врядування, місцеве самоврядування та чіткий розподіл повноважень.",
  },
  {
    number: "03",
    title: "Економіка і праця",
    text: "Підприємництво, приватна ініціатива, конкуренція, продуктивна праця та соціальна відповідальність економіки в межах зрозумілих правових правил.",
  },
  {
    number: "04",
    title: "Громади і регіони",
    text: "Спроможність територіальних громад, субсидіарність, місцевий розвиток і передання рішень на той рівень, де вони можуть бути реалізовані найбільш відповідально.",
  },
  {
    number: "05",
    title: "Безпека і державна спроможність",
    text: "Захист держави, стійкість інституцій, відповідальність влади та здатність України забезпечувати безпеку громадян і функціонування держави.",
  },
  {
    number: "06",
    title: "Україна в Європі",
    text: "Європейський напрям розвитку України, участь у системі європейських інституцій та відповідальне представлення українських інтересів у міжнародному середовищі.",
  },
];

export default function Page() {
  return (
    <>
      <PageShell eyebrow="Документи" title="Програма">
        <p>
          Програмний розділ ХДС систематизує підходи партії до державного
          розвитку, суспільних інституцій, економіки, місцевого
          самоврядування, безпеки та місця України в Європі.
        </p>
      </PageShell>

      <main>
        <section className="section container">
          <div className="section-intro">
            <div>
              <p className="eyebrow">Програмний підхід</p>

              <h2>
                Від цінностей
                <br />
                до державної політики
              </h2>
            </div>

            <div className="section-intro-copy">
              <p>
                Програма переводить ціннісні засади християнської демократії
                у площину державних рішень, суспільних інституцій та
                практичної політики.
              </p>

              <p>
                Її структура має поєднувати довгострокові принципи з
                конкретними напрямами розвитку держави, громад, економіки та
                суспільства.
              </p>
            </div>
          </div>
        </section>

        <section className="institution-section">
          <div className="container institution-grid">
            <div>
              <p className="eyebrow eyebrow-light">Логіка програми</p>

              <h2>
                Цінності.
                <br />
                Принципи.
                <br />
                Рішення.
              </h2>
            </div>

            <div className="institution-text">
              <p>
                Програмний документ має відповідати на два взаємопов’язані
                питання: якими принципами керується політична організація і
                як ці принципи застосовуються до конкретних сфер державної
                політики.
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
              <p className="eyebrow">Основні напрями</p>
              <h2>Структура програмних положень</h2>
            </div>

            <p className="section-intro-copy">
              Основні тематичні блоки, за якими можуть бути систематизовані
              програмні документи та офіційні позиції.
            </p>
          </div>

          <div className="values-grid">
            {programDirections.map((direction) => (
              <article className="value-card" key={direction.title}>
                <span className="pillar-number">{direction.number}</span>

                <div>
                  <h3>{direction.title}</h3>
                  <p>{direction.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section home-documents">
          <div className="container documents-callout">
            <div>
              <p className="eyebrow">Офіційні матеріали</p>

              <h2>
                Програмні
                <br />
                документи
              </h2>
            </div>

            <div>
              <p>
                У цьому розділі публікуються програмні документи ХДС та їхні
                офіційні редакції. Для кожного документа можуть зазначатися
                дата, статус редакції та інші необхідні реквізити.
              </p>

              <div className="hero-actions">
                <Link className="button" href="/documents">
                  Документи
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