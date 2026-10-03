import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <div className="footer-brand">ХДС</div>
          <p>Офіційний вебсайт Християнсько-Демократичного Союзу.</p>
        </div>
        <div>
          <h2>Інформація</h2>
          <Link href="/about">Про ХДС</Link>
          <Link href="/documents">Документи</Link>
          <Link href="/news">Новини</Link>
        </div>
        <div>
          <h2>Зв’язок</h2>
          <Link href="/contacts">Контакти</Link>
          <Link href="/join">Участь</Link>
          <Link href="/privacy">Захист даних</Link>
        </div>
      </div>
      <div className="container footer-bottom">© {new Date().getFullYear()} Християнсько-Демократичний Союз</div>
    </footer>
  );
}
