import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "../components/site-header";
import { SiteFooter } from "../components/site-footer";

export const metadata: Metadata = {
  title: { default: "Християнсько-Демократичний Союз", template: "%s | ХДС" },
  description: "Офіційний вебсайт Християнсько-Демократичного Союзу.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="uk"><body><SiteHeader />{children}<SiteFooter /></body></html>;
}
