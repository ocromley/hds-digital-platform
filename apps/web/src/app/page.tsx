import Link from "next/link";

export default function HomePage() {
  return (
    <main>
      <section className="home-hero">
        <div className="container hero-grid">
          <div>
            <p className="eyebrow">Офіційний вебсайт</p>
            <h1>Християнсько-<br />Демократичний Союз</h1>
            <p className="lead">Офіційні документи, програмні позиції, інформація про керівні органи, регіональну структуру та діяльність ХДС.</p>
            <div className="hero-actions">
              <Link className="button" href="/about">Про ХДС</Link>
              <Link className="button button-ghost" href="/documents">Документи</Link>
            </div>
          </div>
          <aside className="hero-panel">
            <span>ХДС</span>
            <p>Гідність людини · відповідальність · солідарність · субсидіарність · верховенство права</p>
          </aside>
        </div>
      </section>

      <section className="section container">
        <div className="section-heading">
          <p className="eyebrow">Основні розділи</p>
          <h2>Інформація про партію</h2>
        </div>
        <div className="card-grid">
          <Link className="card" href="/values"><span>01</span><h3>Цінності</h3><p>Засади, на яких ґрунтується діяльність ХДС.</p></Link>
          <Link className="card" href="/program"><span>02</span><h3>Програма</h3><p>Офіційні програмні документи та напрями політики.</p></Link>
          <Link className="card" href="/regions"><span>03</span><h3>Регіони</h3><p>Інформація про територіальну структуру організації.</p></Link>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container split">
          <div><p className="eyebrow">Документи</p><h2>Офіційні матеріали ХДС</h2></div>
          <div><p>Статутні, програмні та інші оприлюднені документи зберігатимуться в єдиному структурованому розділі.</p><Link className="inline-arrow" href="/documents">Перейти до документів →</Link></div>
        </div>
      </section>
    </main>
  );
}
