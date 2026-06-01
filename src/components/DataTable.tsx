import { useState, useMemo } from 'react'
import { ChevronUp, ChevronDown, ChevronLeft, ChevronRight, Search } from 'lucide-react'

interface Column<T> {
  key: keyof T | string
  label: string
  sortable?: boolean
  render?: (item: T) => React.ReactNode
}

interface DataTableProps<T> {
  data: T[]
  columns: Column<T>[]
  searchPlaceholder?: string
  searchKeys?: (keyof T)[]
  pageSize?: number
}

export default function DataTable<T extends Record<string, unknown>>({
  data,
  columns,
  searchPlaceholder = 'Search...',
  searchKeys = [],
  pageSize = 8,
}: DataTableProps<T>) {
  const [search, setSearch] = useState('')
  const [sortKey, setSortKey] = useState<string | null>(null)
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc')
  const [page, setPage] = useState(1)

  const filtered = useMemo(() => {
    if (!search || searchKeys.length === 0) return data
    const q = search.toLowerCase()
    return data.filter(item =>
      searchKeys.some(key => {
        const val = item[key]
        return val != null && String(val).toLowerCase().includes(q)
      })
    )
  }, [data, search, searchKeys])

  const sorted = useMemo(() => {
    if (!sortKey) return filtered
    return [...filtered].sort((a, b) => {
      const aVal = a[sortKey]
      const bVal = b[sortKey]
      const aStr = aVal != null ? String(aVal) : ''
      const bStr = bVal != null ? String(bVal) : ''
      const cmp = aStr.localeCompare(bStr, undefined, { numeric: true })
      return sortDir === 'asc' ? cmp : -cmp
    })
  }, [filtered, sortKey, sortDir])

  const totalPages = Math.ceil(sorted.length / pageSize)
  const paged = sorted.slice((page - 1) * pageSize, page * pageSize)

  const handleSort = (key: string) => {
    if (sortKey === key) {
      setSortDir(prev => (prev === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortKey(key)
      setSortDir('asc')
    }
    setPage(1)
  }

  return (
    <div className="glass rounded-xl overflow-hidden">
      {searchKeys.length > 0 && (
        <div className="p-4 border-b border-[var(--color-dark-700)] light:border-gray-200">
          <div className="relative max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--color-dark-400)] light:text-gray-400" />
            <input
              type="text"
              placeholder={searchPlaceholder}
              value={search}
              onChange={e => { setSearch(e.target.value); setPage(1) }}
              className="w-full pl-10 pr-4 py-2 rounded-lg text-sm
                bg-[var(--color-dark-800)] light:bg-gray-50
                border border-[var(--color-dark-600)] light:border-gray-200
                text-[var(--color-dark-100)] light:text-gray-900
                placeholder:text-[var(--color-dark-400)] light:placeholder:text-gray-400
                focus:outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-500/30
                transition-all"
            />
          </div>
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[var(--color-dark-700)] light:border-gray-200">
              {columns.map(col => (
                <th
                  key={String(col.key)}
                  className={`px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider 
                    text-[var(--color-dark-400)] light:text-gray-500
                    ${col.sortable ? 'cursor-pointer select-none hover:text-[var(--color-dark-200)] light:hover:text-gray-700 transition-colors' : ''}`}
                  onClick={() => col.sortable && handleSort(String(col.key))}
                >
                  <div className="flex items-center gap-1">
                    {col.label}
                    {col.sortable && sortKey === String(col.key) && (
                      sortDir === 'asc' ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--color-dark-700)] light:divide-gray-100">
            {paged.map((item, i) => (
              <tr
                key={i}
                className="transition-colors hover:bg-[var(--color-dark-800)]/50 light:hover:bg-gray-50"
              >
                {columns.map(col => (
                  <td
                    key={String(col.key)}
                    className="px-6 py-4 text-sm text-[var(--color-dark-200)] light:text-gray-700"
                  >
                    {col.render ? col.render(item) : (item[col.key as keyof T] as React.ReactNode)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between px-6 py-3 border-t border-[var(--color-dark-700)] light:border-gray-200">
          <p className="text-sm text-[var(--color-dark-400)] light:text-gray-500">
            Showing {(page - 1) * pageSize + 1}–{Math.min(page * pageSize, sorted.length)} of {sorted.length}
          </p>
          <div className="flex items-center gap-2">
            <button
              disabled={page === 1}
              onClick={() => setPage(p => p - 1)}
              className="p-1.5 rounded-lg transition-colors disabled:opacity-30 
                hover:bg-[var(--color-dark-700)] light:hover:bg-gray-100
                text-[var(--color-dark-300)] light:text-gray-500"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
              <button
                key={p}
                onClick={() => setPage(p)}
                className={`w-8 h-8 rounded-lg text-sm font-medium transition-all
                  ${p === page
                    ? 'gradient-bg text-white shadow-lg shadow-accent-500/25'
                    : 'text-[var(--color-dark-300)] light:text-gray-500 hover:bg-[var(--color-dark-700)] light:hover:bg-gray-100'
                  }`}
              >
                {p}
              </button>
            ))}
            <button
              disabled={page === totalPages}
              onClick={() => setPage(p => p + 1)}
              className="p-1.5 rounded-lg transition-colors disabled:opacity-30 
                hover:bg-[var(--color-dark-700)] light:hover:bg-gray-100
                text-[var(--color-dark-300)] light:text-gray-500"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
