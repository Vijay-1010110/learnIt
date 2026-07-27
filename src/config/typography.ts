export interface TypographyConfig {
  lineHeight: number;
  wordSpacing: string;
  letterSpacing: string;
  paragraphSpacing: string;
  headingMarginTop: string;
  headingMarginBottom: string;
  hasDivider: boolean;
  dividerWidth?: string;
  dividerColor?: string;
}

export const languageTypography: Record<string, TypographyConfig> = {
  en: {
    lineHeight: 1.6,
    wordSpacing: 'normal',
    letterSpacing: 'normal',
    paragraphSpacing: '1em',
    headingMarginTop: '2em',
    headingMarginBottom: '1em',
    hasDivider: false,
  },
  hi: {
    lineHeight: 1.85,
    wordSpacing: '0.05em',
    letterSpacing: '0.01em',
    paragraphSpacing: '1.5em',
    headingMarginTop: '2.5em',
    headingMarginBottom: '1.5em',
    hasDivider: true,
    dividerWidth: '100%',
    dividerColor: 'linear-gradient(90deg, rgba(255,255,255,0.05), rgba(255,255,255,0.2) 50%, rgba(255,255,255,0.05))',
  }
  // Add other languages here in the future, e.g., 'ar' for Arabic (RTL, custom line-height)
};

export function getTypography(language: string = 'en'): TypographyConfig {
  return languageTypography[language] || languageTypography['en'];
}
