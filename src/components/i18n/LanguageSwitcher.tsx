'use client';
import { useTranslation } from './I18nProvider';

export default function LanguageSwitcher() {
  const { locale, setLocale } = useTranslation();

  return (
    <select 
      value={locale} 
      onChange={(e) => {
        const newLocale = e.target.value as 'en' | 'es' | 'hi';
        setLocale(newLocale);
        document.cookie = `NEXT_LOCALE=${newLocale}; path=/; max-age=31536000`;
        // Hard refresh to ensure server components re-fetch translated data
        window.location.reload();
      }}
      style={{
        padding: '0.5rem',
        borderRadius: '6px',
        border: '1px solid var(--border-color)',
        background: 'var(--bg-card)',
        color: 'var(--text-primary)',
        cursor: 'pointer',
        fontWeight: 500
      }}
    >
      <option value="en">English</option>
      <option value="es">Español</option>
      <option value="hi">Hindi</option>
    </select>
  );
}
