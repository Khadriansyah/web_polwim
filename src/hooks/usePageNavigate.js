import { useNavigate } from 'react-router-dom'
import { pathFor } from '../seo/routes'

/**
 * Navigasi kompatibel dengan page ID lama (`onNavigate('pmb')`, `onNavigate('berita', { beritaId })`).
 */
export function usePageNavigate() {
  const navigate = useNavigate()

  return (pageId, opts) => {
    navigate(pathFor(pageId, opts))
  }
}
