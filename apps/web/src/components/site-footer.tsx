import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-identity">
          <Link className="footer-brand" href="/" aria-label="ХДС — головна">
            <span className="footer-brand-mark" aria-hidden="true">
              <img src="/brand/hds-symbol-gold.svg" alt="" />
            </span>

            <span className="footer-brand-name">
              Християнсько-
              <br />
              Демократичний Союз
            </span>
          </Link>

          <p className="footer-description">
            Офіційний вебсайт Християнсько-Демократичного Союзу.
          </p>
        </div>

        <div className="footer-column">
          <h2>Інформація</h2>
          <Link href="/about">Про ХДС</Link>
          <Link href="/documents">Документи</Link>
          <Link href="/news">Новини</Link>
        </div>

        <div className="footer-column">
          <h2>Зв’язок</h2>
          <Link href="/contacts">Контакти</Link>
          <Link href="/join">Участь</Link>
          <Link href="/privacy">Захист даних</Link>
        </div>
      </div>

      <div className="container footer-bottom">
        © {new Date().getFullYear()} Християнсько-Демократичний Союз
      </div>
    </footer>
  );
}
