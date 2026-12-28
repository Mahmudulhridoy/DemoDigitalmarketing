export const themeTokens = {
  backgroundPrimary: '#F5EFE6',
  backgroundSecondary: '#EEE4D5',
  backgroundDark: '#26231F',
  surfaceLight: '#FFF9F0',
  surfaceDark: '#332D26',
  textPrimary: '#29251F',
  textSecondary: '#71675A',
  textLight: '#FAF5ED',
  accentPrimary: '#A66B42',
  accentSecondary: '#C89462',
  accentOlive: '#777B55',
  accentClay: '#B8795A',
  borderLight: '#E2D5C4',
  borderDark: '#463B30',
} as const;

export const pendulumFontOptions = [
  { id: 'archivo', label: 'Archivo Black', cssVar: 'var(--font-pd-archivo)', family: 'Archivo', tracking: '-0.035em' },
  { id: 'anton', label: 'Anton', cssVar: 'var(--font-pd-anton)', family: 'Anton', tracking: '0.01em' },
  { id: 'bricolage', label: 'Bricolage', cssVar: 'var(--font-pd-bricolage)', family: 'Bricolage Grotesque', tracking: '-0.02em' },
  { id: 'unbounded', label: 'Unbounded', cssVar: 'var(--font-pd-unbounded)', family: 'Unbounded', tracking: '-0.015em' },
  { id: 'serif', label: 'DM Serif', cssVar: 'var(--font-pd-serif)', family: 'DM Serif Display', tracking: '0em' },
] as const;

export type PendulumFontId = (typeof pendulumFontOptions)[number]['id'];
