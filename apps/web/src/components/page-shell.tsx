import type { ReactNode } from "react";

export function PageShell({ eyebrow, title, children }: { eyebrow: string; title: string; children: ReactNode }) {
  return (
    <main>
      <section className="page-hero container">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <div className="page-intro">{children}</div>
      </section>
    </main>
  );
}
