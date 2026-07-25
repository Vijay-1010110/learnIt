import type { Metadata } from "next";
import Script from "next/script";
import { Inter } from "next/font/google";
import "./globals.css";
import { I18nProvider } from "@/components/i18n/I18nProvider";
import LanguageSwitcher from "@/components/i18n/LanguageSwitcher";
import ThemeToggle from "@/components/ThemeToggle";
import Link from "next/link";
import { getUserSession } from "@/lib/auth";
import GlobalShell from "@/components/GlobalShell";
import { checkProStatus } from "@/lib/subscription";
import GlobalAudioPlayer from "@/components/audio/GlobalAudioPlayer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "LearnIt - Sandbox Education",
  description: "Interactive playgrounds for learning concepts.",
};

import { cookies } from "next/headers";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await getUserSession();
  let isPro = false;

  if (session?.role === 'STUDENT') {
    isPro = await checkProStatus(session.userId);
  }
  
  const cookieStore = await cookies();
  const localeCookie = cookieStore.get('NEXT_LOCALE')?.value || 'en';

  return (
    <html lang={localeCookie} suppressHydrationWarning>
      <head>
      </head>
      <body className={inter.className}>
        <Script
          id="theme-initializer"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var savedTheme = localStorage.getItem('theme');
                  if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                    document.documentElement.setAttribute('data-theme', 'dark');
                  } else {
                    document.documentElement.setAttribute('data-theme', 'light');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
        <I18nProvider initialLocale={localeCookie as 'en' | 'es' | 'hi'}>
          <GlobalShell session={session} isPro={isPro}>
            <GlobalAudioPlayer />
            {children}
          </GlobalShell>
        </I18nProvider>
      </body>
    </html>
  );
}
