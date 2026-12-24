import { getPageId } from '@routes/paths'
import { useLocation } from 'react-router'

// The page in view. An address that isn't one of the pages has no id.
export const usePage = () => {
  const { pathname } = useLocation()
  const path = pathname.replace(/\/+$/, '') || '/'

  return { id: getPageId(path), path }
}
