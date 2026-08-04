import { Helmet } from 'react-helmet-async'
import { useLocation } from 'react-router-dom'
import { useAdminData } from '../context/AdminDataContext'
import {
  DEFAULT_SEO,
  DEFAULT_SITE_URL,
  SITE_NAME,
  SITE_SHORT_NAME,
  getSiteUrl,
} from './siteConfig'
import { PAGE_SEO, isAdminPath, pageIdFromPath } from './routes'

/**
 * @param {{
 *   title?: string
 *   description?: string
 *   image?: string
 *   type?: string
 *   noindex?: boolean
 *   article?: { publishedTime?: string, author?: string, section?: string }
 * }} [props]
 */
export default function SeoHead({
  title,
  description,
  image,
  type = 'website',
  noindex,
  article,
} = {}) {
  const location = useLocation()
  const { kontakInfo } = useAdminData()
  const siteUrl = getSiteUrl(kontakInfo?.website || DEFAULT_SITE_URL)
  const pageId = pageIdFromPath(location.pathname)
  const admin = isAdminPath(location.pathname) || noindex === true

  const pageDefaults = PAGE_SEO[pageId] || PAGE_SEO.beranda
  const homeTitle = kontakInfo?.seoTitle || DEFAULT_SEO.seoTitle
  const homeDescription = kontakInfo?.seoDescription || DEFAULT_SEO.seoDescription

  const resolvedTitle =
    title ||
    (pageId === 'beranda' ? homeTitle : pageDefaults.title) ||
    SITE_NAME

  const resolvedDescription =
    description ||
    (pageId === 'beranda' ? homeDescription : pageDefaults.description) ||
    DEFAULT_SEO.seoDescription

  const canonical = `${siteUrl}${location.pathname === '/' ? '' : location.pathname}`
  const ogImage = image
    ? image.startsWith('http')
      ? image
      : `${siteUrl}${image.startsWith('/') ? image : `/${image}`}`
    : `${siteUrl}/logo.png`

  const keywords = [
    'Politeknik Wahdah Islamiyah Makassar',
    'POLTEKWIM',
    'poltekwim.ac.id',
    'PMB POLTEKWIM 2026',
    'Politeknik Makassar',
    'Kampus Vokasi Makassar',
    'TRKJ',
    'ALKS',
    'MKSP',
    'Pendaftaran Mahasiswa Baru Makassar',
    'Kampus Vokasi Islami',
    'Kuliah Vokasi Makassar'
  ].join(', ')

  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollegeOrUniversity',
    name: SITE_NAME,
    alternateName: [SITE_SHORT_NAME, 'Poltek Wahdah', 'Politeknik Wahdah'],
    url: siteUrl,
    logo: `${siteUrl}/logo.png`,
    image: `${siteUrl}/logo.png`,
    description: resolvedDescription,
    email: kontakInfo?.email || 'admin@poltekwim.ac.id',
    telephone: kontakInfo?.telepon || '082349502339',
    address: {
      '@type': 'PostalAddress',
      streetAddress: kontakInfo?.alamat || 'Jl. Inspeksi PAM Manggala',
      addressLocality: 'Makassar',
      addressRegion: 'Sulawesi Selatan',
      postalCode: '90234',
      addressCountry: 'ID'
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: -5.177,
      longitude: 119.487
    },
    department: [
      { '@type': 'EducationalOrganization', name: 'Teknologi Rekayasa Komputer dan Jaringan (TRKJ)' },
      { '@type': 'EducationalOrganization', name: 'Akuntansi Lembaga Keuangan Syariah (ALKS)' },
      { '@type': 'EducationalOrganization', name: 'Manajemen Keuangan Sektor Publik (MKSP)' }
    ],
    sameAs: [
      kontakInfo?.sosialMedia?.instagram,
      kontakInfo?.sosialMedia?.facebook,
      kontakInfo?.sosialMedia?.youtube,
      kontakInfo?.sosialMedia?.tiktok,
      'https://pmb.uwais.ac.id',
      'https://journal.uwais.ac.id/'
    ].filter(Boolean)
  }

  const breadcrumbJsonLd = location.pathname !== '/' && !admin ? {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Beranda',
        item: siteUrl
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: resolvedTitle.split('|')[0].trim(),
        item: canonical
      }
    ]
  } : null

  const articleJsonLd =
    type === 'article' && title
      ? {
          '@context': 'https://schema.org',
          '@type': 'NewsArticle',
          headline: title,
          description: resolvedDescription,
          image: ogImage,
          datePublished: article?.publishedTime,
          author: article?.author
            ? { '@type': 'Person', name: article.author }
            : { '@type': 'Organization', name: SITE_NAME },
          publisher: {
            '@type': 'Organization',
            name: SITE_NAME,
            logo: { '@type': 'ImageObject', url: `${siteUrl}/logo.png` },
          },
          mainEntityOfPage: canonical,
          articleSection: article?.section,
        }
      : null

  return (
    <Helmet prioritizeSeoTags>
      <html lang="id" />
      <title>{resolvedTitle}</title>
      <meta name="description" content={resolvedDescription} />
      <meta name="keywords" content={keywords} />
      <link rel="canonical" href={canonical} />
      {admin ? (
        <meta name="robots" content="noindex, nofollow" />
      ) : (
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
      )}

      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content="id_ID" />
      <meta property="og:title" content={resolvedTitle} />
      <meta property="og:description" content={resolvedDescription} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={ogImage} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={resolvedTitle} />
      <meta name="twitter:description" content={resolvedDescription} />
      <meta name="twitter:image" content={ogImage} />

      {!admin && (
        <script type="application/ld+json">{JSON.stringify(orgJsonLd)}</script>
      )}
      {breadcrumbJsonLd && (
        <script type="application/ld+json">{JSON.stringify(breadcrumbJsonLd)}</script>
      )}
      {articleJsonLd && (
        <script type="application/ld+json">{JSON.stringify(articleJsonLd)}</script>
      )}
    </Helmet>
  )
}
