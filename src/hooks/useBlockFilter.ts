import { filterBySearch, type Searchable } from '@utils/search'
import { useSearchParams } from 'react-router'

// Kept in the address, so a search survives a reload and can be shared.
export const useBlockFilter = <Item extends Searchable & { kind: string }>(items: Item[]) => {
  const [params, setParams] = useSearchParams()
  const search = params.get('search') ?? ''
  const kind = params.get('kind') ?? undefined
  const found = filterBySearch(items, search).filter((item) => !kind || item.kind === kind)

  const update = (name: 'search' | 'kind', value = '') =>
    setParams(
      (current) => {
        const next = new URLSearchParams(current)

        if (value) {
          next.set(name, value)
        } else {
          next.delete(name)
        }

        return next
      },
      { replace: true },
    )

  return {
    search,
    kind,
    found,
    setSearch: (value: string) => update('search', value),
    setKind: (value: string | undefined) => update('kind', value),
  }
}
