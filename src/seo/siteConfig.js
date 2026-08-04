export const DEFAULT_SITE_URL = 'https://poltekwim.ac.id'
export const SITE_NAME = 'Politeknik Wahdah Islamiyah Makassar'
export const SITE_SHORT_NAME = 'POLTEKWIM'

export const DEFAULT_SEO = {
  seoTitle: 'Politeknik Wahdah Islamiyah Makassar | Kampus Vokasi Islami',
  seoDescription:
    'Website resmi Politeknik Wahdah Islamiyah Makassar (POLTEKWIM). Menyelenggarakan pendidikan vokasi D-III dan D-IV berbasis kompetensi dan nilai Islam.',
}

/** @param {string} [website] */
export function getSiteUrl(website) {
  const raw = (website || DEFAULT_SITE_URL).trim().replace(/\/$/, '')
  try {
    return new URL(raw).origin
  } catch {
    return DEFAULT_SITE_URL
  }
}

/** @param {string} text */
export function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)
}
