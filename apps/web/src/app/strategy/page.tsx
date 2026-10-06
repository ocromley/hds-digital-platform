import Link from "next/link";
import { PageShell } from "../../components/page-shell";

export const metadata = {
  title: "Стратегія",
  description:
    "Стратегічні напрями Християнсько-Демократичного Союзу: сильні інституції, безпека, людський розвиток, економічна спроможність, громади та європейська Україна.",
};

const strategicDirections = [
  {
    number: "01",
    title: "Сильні інституції",
    text: "Державна спроможність, верховенство права, відповідальне врядування та інституції, здатні діяти передбачувано, професійно й у межах визначених повноважень.",
  },
  {
    number: "02",
    title: "Безпека і стійкість",
    text: "Здатність держави захищати громадян, територію та демократичний порядок, підтримувати суспільну стійкість і забезпечувати безперервність ключових державних функцій.",
  },
  {
    number: "03",
    title: "Людський розвиток",
    text: "Освіта, культура, родина, охорона здоров’я, соціальна відповідальність та створення умов, у яких людина може реалізовувати свободу, здібності й відповідальність.",
  },
  {
    number: "04",
    title: "Економічна спроможність",
    text: "Продуктивна економіка, підприємництво, приватна ініціатива, інвестиції, відповідальна конкуренція та формування довгострокових передумов для економічного розвитку.",
  },
  {
    number: "05",
    title: "Сильні громади",
    text: "Субсидіарність, місцеве самоврядування, спроможні територіальні громади та розподіл відповідальності між державним, регіональним і місцевим рівнями.",
  },
  {
    number: "06",
    title: "Європейська Україна",
    text: "Європейський напрям розвитку держави, інтеграція до європейського політичного, правового й економічного простору та відповідальне представлення інтересів України.",
  },
];

export default function Page() {
  return (
    <>
      <PageShell eyebrow="Стратегічні матеріали" title="Стратегія">
        <p>
          Стратегічний розділ визначає довгострокову рамку розвитку держави,
          суспільства та інституцій і пов’язує ціннісні засади з програмними
          пріоритетами та напрямами практичної політики.
        </p>
      </PageShell>

      <main>
        <section className="section container">
          <div className="section-intro">
            <div>
              <p className="eyebrow">Довгостроковий горизонт</p>

              <h2>
                Від політичних рішень
                <br />
                до моделі розвитку
              </h2>
            </div>

            <div className="section-intro-copy">
              <p>
                Стратегія розглядає розвиток України не як сукупність
                окремих рішень, а як послідовний процес зміцнення держави,
                суспільства, економіки та демократичних інституцій.
              </p>

              <p>
                Її завдання — визначити довгострокові орієнтири, за якими
                програмні положення можуть переходити у взаємопов’язані
                напрями державної політики.
              </p>
            </div>
          </div>
        </section>

        <section className="institution-section">
          <div className="container institution-grid">
            <div>
              <p className="eyebrow eyebrow-light">Стратегічна рамка</p>

              <h2>
                Стійкість.
                <br />
                Розвиток.
                <br />
                Відповідальність.
              </h2>
            </div>

            <div className="institution-text">
              <p>
                Довгострокова стратегія потребує не лише визначення цілей,
                а й спроможних інституцій, відповідальності за рішення та
                послідовності між цінностями, програмою і практичною
                державною політикою.
              </p>

              <Link className="text-link text-link-light" href="/program">
                Програма ХДС →
              </Link>
            </div>
          </div>
        </section>

        <section className="section container">
          <div className="section-intro">
            <div>
              <p className="eyebrow">Стратегічні напрями</p>
              <h2>Довгострокові пріоритети</h2>
            </div>

            <p className="section-intro-copy">
              Тематичні напрями, навколо яких можуть систематизуватися
              стратегічні документи, аналітичні матеріали та довгострокові
              політичні підходи.
            </p>
          </div>

          <div className="values-grid">
            {strategicDirections.map((direction) => (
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

        <section className="institution-section">
          <div className="container institution-grid">
            <div>
              <p className="eyebrow eyebrow-light">Послідовність</p>

              <h2>
                Цінності.
                <br />
                Програма.
                <br />
                Стратегія.
              </h2>
            </div>

            <div className="institution-text">
              <p>
                Цінності визначають принципи. Програма систематизує політичні
                підходи. Стратегія формує довгострокову рамку, у якій ці
                підходи можуть бути пов’язані з цілями, пріоритетами та
                послідовністю дій.
              </p>

              <Link className="text-link text-link-light" href="/values">
                Цінності ХДС →
              </Link>
            </div>
          </div>
        </section>

        <section className="section home-documents">
          <div className="container documents-callout">
            <div>
              <p className="eyebrow">Офіційні матеріали</p>

              <h2>
                Стратегічні
                <br />
                документи
              </h2>
            </div>

            <div>
              <p>
                У цьому розділі публікуються офіційно оприлюднені
                стратегічні документи та матеріали ХДС. Для документів
                можуть зазначатися статус, редакція, дата та інші необхідні
                реквізити.
              </p>

              <div className="hero-actions">
                <Link className="button" href="/documents">
                  Документи
                </Link>

                <Link className="button button-ghost" href="/program">
                  Програма
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}