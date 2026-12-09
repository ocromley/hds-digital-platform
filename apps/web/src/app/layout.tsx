import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "../components/site-header";
import { SiteFooter } from "../components/site-footer";

export const metadata: Metadata = {
  title: {
    default: "Християнсько-Демократичний Союз",
    template: "%s | ХДС",
  },
  description: "Офіційний вебсайт Християнсько-Демократичного Союзу.",
  applicationName: "ХДС",
  category: "politics",
  openGraph: {
    type: "website",
    locale: "uk_UA",
    siteName: "Християнсько-Демократичний Союз",
    title: "Християнсько-Демократичний Союз",
    description: "Офіційний вебсайт Християнсько-Демократичного Союзу.",
  },
  twitter: {
    card: "summary",
    title: "Християнсько-Демократичний Союз",
    description: "Офіційний вебсайт Християнсько-Демократичного Союзу.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uk">
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
