import data from '../data/mockCustomers.json'
import type { Customer, SortKey } from '../types'

export type ListParams = {
  page: number;
  pageSize: number;
  query?: string;
  sort?: SortKey;
}

export type ListResult = {
  items: Customer[];
  total: number;
}

// Simple in-memory "API" with artificial delay and optional error
export async function listCustomers({ page, pageSize, query, sort = 'newest' }: ListParams): Promise<ListResult> {
  await new Promise(r => setTimeout(r, 400)) // simulate latency

  // Occasionally throw a non-fatal error to demonstrate error UI
  if (Math.random() < 0.05) {
    throw new Error('Transient network error')
  }

  let rows = (data as Customer[]).slice()

  if (query && query.trim()) {
    const q = query.trim().toLowerCase()
    rows = rows.filter(r => 
      r.name.toLowerCase().includes(q) ||
      r.company.toLowerCase().includes(q) ||
      r.email.toLowerCase().includes(q)
    )
  }

  rows.sort((a, b) => {
    if (sort === 'newest') return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    if (sort === 'name') return a.name.localeCompare(b.name)
    if (sort === 'status') return a.status.localeCompare(b.status) || a.name.localeCompare(b.name)
    return 0
  })

  const total = rows.length
  const start = (page - 1) * pageSize
  const items = rows.slice(start, start + pageSize)
  return { items, total }
}
