import Link from "next/link";
export function ContentCard({ type, date, title, href }: { type: string; date: string; title: string; href: string }) { return <article className="content-card"><div className="content-meta"><span>{type}</span><time>{date}</time></div><h3>{title}</h3><Link href={href}>Відкрити →</Link></article>; }
