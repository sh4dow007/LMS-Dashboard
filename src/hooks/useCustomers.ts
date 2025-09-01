import { useEffect, useState } from 'react'
import type { Customer, SortKey } from '../types'
import { listCustomers } from '../services/customers'

export function useCustomers(params: { page: number; pageSize: number; query: string; sort: SortKey }) {
  const [items, setItems] = useState<Customer[]>([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)
    listCustomers(params)
      .then(({ items, total }) => {
        if (cancelled) return
        setItems(items)
        setTotal(total)
      })
      .catch((e) => {
        if (cancelled) return
        setError(e?.message || 'Unknown error')
      })
      .finally(() => {
        if (cancelled) return
        setLoading(false)
      })
    return () => { cancelled = true as unknown as boolean } // TS trick to ensure cleanup flag
  }, [params.page, params.pageSize, params.query, params.sort])

  return { items, total, loading, error }
}
