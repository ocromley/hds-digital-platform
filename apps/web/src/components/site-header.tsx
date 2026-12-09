import Link from "next/link";

const nav = [
  ["Про ХДС", "/about"],
  ["Цінності", "/values"],
  ["Програма", "/program"],
  ["Стратегія", "/strategy"],
  ["Команда", "/team"],
  ["Регіони", "/regions"],
  ["Новини", "/news"],
  ["Документи", "/documents"],
];

const mobileNav = [...nav, ["Контакти", "/contacts"]];

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="brand" href="/" aria-label="ХДС — головна">
          <span className="brand-mark" aria-hidden="true">
            <img src="/brand/hds-symbol-gold.svg" alt="" />
          </span>

          <span className="brand-name">
            <span>Християнсько-</span>
            <span>Демократичний Союз</span>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Головна навігація">
          {nav.map(([label, href]) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <Link className="text-link" href="/contacts">
            Контакти
          </Link>

          <Link className="button button-small" href="/join">
            Приєднатися
          </Link>
        </div>
      </div>

      <div className="mobile-menu container">
  <details>
    <summary>Меню</summary>

    <nav className="mobile-menu-links" aria-label="Мобільна навігація">
      {mobileNav.map(([label, href]) => (
        <Link key={href} href={href}>
          {label}
        </Link>
      ))}
    </nav>
  </details>
</div>
    </header>
  );
}