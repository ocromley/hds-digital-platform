import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Християнсько-Демократичний Союз", template: "%s | ХДС" },
  description: "Офіційний вебсайт Християнсько-Демократичного Союзу.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="uk"><body>{children}</body></html>;
}
