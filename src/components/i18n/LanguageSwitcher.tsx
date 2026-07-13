'use client';
import { useTranslation } from './I18nProvider';

export default function LanguageSwitcher() {
  const { locale, setLocale } = useTranslation();

  return (
    <select 
      value={locale} 
      onChange={(e) => setLocale(e.target.value as 'en' | 'es')}
      style={{
        padding: '0.5rem',
        borderRadius: '6px',
        border: '1px solid var(--primary)',
        background: 'var(--background)',
        color: 'var(--foreground)',
        cursor: 'pointer',
        fontWeight: 500
      }}
    >
      <option value="en">English</option>
      <option value="es">Español</option>
    </select>
  );
}
