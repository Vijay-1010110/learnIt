import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { I18nProvider } from "@/components/i18n/I18nProvider";
import LanguageSwitcher from "@/components/i18n/LanguageSwitcher";
import ThemeToggle from "@/components/ThemeToggle";
import Link from "next/link";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "LearnIt - Sandbox Education",
  description: "Interactive playgrounds for learning concepts.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <I18nProvider>
          <header style={{ padding: '1rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #eaeaea', background: 'var(--bg-card)' }}>
            <Link href="/" style={{ textDecoration: 'none', color: 'var(--text-primary)', fontWeight: 'bold', fontSize: '1.5rem' }}>LearnIt</Link>
            <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
              <Link href="/courses" style={{ color: 'var(--text-primary)', textDecoration: 'none' }}>Courses</Link>
              <Link href="/admin" style={{ color: 'var(--text-primary)', textDecoration: 'none' }}>Admin</Link>
              <LanguageSwitcher />
              <ThemeToggle />
            </div>
          </header>
          {children}
        </I18nProvider>
      </body>
    </html>
  );
}
