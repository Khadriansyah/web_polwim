import { DEFAULT_SEO, SITE_SHORT_NAME, slugify } from './siteConfig'

/** Page ID → path (public + admin) */
export const PAGE_PATHS = {
  beranda: '/',
  'tentang-kami': '/tentang-kami',
  'visi-misi': '/visi-misi',
  'struktur-organisasi': '/struktur-organisasi',
  prodi: '/prodi',
  dosen: '/dosen',
  pmb: '/pmb',
  berita: '/berita',
  galeri: '/galeri',
  kontak: '/kontak',
  'admin-login': '/admin/login',
  'admin-dashboard': '/admin',
  'admin-berita': '/admin/berita',
  'admin-galeri': '/admin/galeri',
  'admin-dosen': '/admin/dosen',
  'admin-prodi': '/admin/prodi',
  'admin-statis': '/admin/statis',
  'admin-pengaturan': '/admin/pengaturan',
}

/** Default per-page SEO (title/description). Home title/description can be overridden by admin. */
export const PAGE_SEO = {
  beranda: {
    title: DEFAULT_SEO.seoTitle,
    description: DEFAULT_SEO.seoDescription,
  },
  'tentang-kami': {
    title: `Tentang Kami | ${SITE_SHORT_NAME}`,
    description:
      'Sejarah dan profil Politeknik Wahdah Islamiyah Makassar — kampus vokasi berbasis nilai Islam di Sulawesi Selatan.',
  },
  'visi-misi': {
    title: `Visi & Misi | ${SITE_SHORT_NAME}`,
    description:
      'Visi, misi, dan tujuan Politeknik Wahdah Islamiyah Makassar dalam pendidikan vokasi berkualitas.',
  },
  'struktur-organisasi': {
    title: `Struktur Organisasi | ${SITE_SHORT_NAME}`,
    description:
      'Struktur organisasi dan pimpinan Politeknik Wahdah Islamiyah Makassar.',
  },
  prodi: {
    title: `Program Studi | ${SITE_SHORT_NAME}`,
    description:
      'Program studi D-III dan D-IV di POLTEKWIM: TRKJ, ALKS, dan MKSP.',
  },
  dosen: {
    title: `Direktori Dosen | ${SITE_SHORT_NAME}`,
    description:
      'Direktori dosen dan tenaga pengajar Politeknik Wahdah Islamiyah Makassar.',
  },
  pmb: {
    title: `Penerimaan Mahasiswa Baru (PMB) | ${SITE_SHORT_NAME}`,
    description:
      'Informasi pendaftaran, jalur masuk, syarat, dan biaya PMB Politeknik Wahdah Islamiyah Makassar.',
  },
  berita: {
    title: `Berita & Pengumuman | ${SITE_SHORT_NAME}`,
    description:
      'Berita, pengumuman, dan informasi terkini dari Politeknik Wahdah Islamiyah Makassar.',
  },
  galeri: {
    title: `Galeri Kegiatan | ${SITE_SHORT_NAME}`,
    description:
      'Galeri foto kegiatan akademik dan kemahasiswaan POLTEKWIM.',
  },
  kontak: {
    title: `Kontak | ${SITE_SHORT_NAME}`,
    description:
      'Alamat, telepon, email, dan kontak resmi Politeknik Wahdah Islamiyah Makassar.',
  },
}

/**
 * @param {string} pageId
 * @param {{ beritaId?: string|number, judul?: string }} [opts]
 */
export function pathFor(pageId, opts = {}) {
  if (pageId === 'berita' && opts.beritaId != null) {
    const slug = opts.judul ? slugify(opts.judul) : ''
    return slug
      ? `/berita/${opts.beritaId}/${slug}`
      : `/berita/${opts.beritaId}`
  }
  return PAGE_PATHS[pageId] || '/'
}

/** @param {string} pathname */
export function pageIdFromPath(pathname) {
  if (!pathname) return 'beranda'
  if (pathname.startsWith('/berita/')) return 'berita'
  if (pathname === '/admin' || pathname === '/admin/') return 'admin-dashboard'
  if (pathname.startsWith('/admin/')) {
    const rest = pathname.replace(/\/$/, '').slice('/admin/'.length)
    const map = {
      login: 'admin-login',
      berita: 'admin-berita',
      galeri: 'admin-galeri',
      dosen: 'admin-dosen',
      prodi: 'admin-prodi',
      statis: 'admin-statis',
      pengaturan: 'admin-pengaturan',
    }
    return map[rest] || 'admin-dashboard'
  }
  const exact = Object.entries(PAGE_PATHS).find(([, p]) => p === pathname)
  return exact?.[0] || 'beranda'
}

export function isAdminPath(pathname) {
  return pathname === '/admin' || pathname.startsWith('/admin/')
}
