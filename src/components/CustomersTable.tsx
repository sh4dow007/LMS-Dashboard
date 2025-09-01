import React from 'react'
import { Card, CardBody, CardHeader } from './Card'
import Input from './Input'
import StatusBadge from './StatusBadge'
import Pagination from './Pagination'
import { useCustomers } from '../hooks/useCustomers'
import type { SortKey } from '../types'
import { Search, ChevronDown } from 'lucide-react'
import { useMemo } from 'react'

const PAGE_SIZE = 8

export default function CustomersTable({ totalEntriesDisplay = '256K' }: { totalEntriesDisplay?: string }) {
  const [page, setPage] = React.useState(1)
  const [query, setQuery] = React.useState('')
  const [sort, setSort] = React.useState<SortKey>('newest')

  const { items, total, loading, error } = useCustomers({ page, pageSize: PAGE_SIZE, query, sort })

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))

  // Reset to page 1 if query or sort changed
  React.useEffect(() => { setPage(1) }, [query, sort])

  return (
    <Card className="mt-6 mx-6">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <div className="text-lg font-semibold">All Customers</div>
            <button className="text-sm text-brand-700 mt-1">Active Members</button>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-72">
              <Input placeholder="Search" value={query} onChange={(e)=>setQuery(e.target.value)} leftIcon={<Search size={16}/>}/>
            </div>
            <div className="text-sm text-gray-500">Sort by:</div>
            <div className="relative">
              <select
                className="appearance-none pr-8 pl-3 py-2 text-sm border border-gray-200 rounded-xl bg-white"
                value={sort} onChange={(e)=>setSort(e.target.value as SortKey)}
              >
                <option value="newest">Newest</option>
                <option value="name">Name</option>
                <option value="status">Status</option>
              </select>
              <ChevronDown size={16} className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-gray-500"/>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardBody>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="text-left text-gray-500 text-sm">
                {['Customer Name','Company','Phone Number','Email','Country','Status'].map(h => (
                  <th key={h} className="px-2 py-3 font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading && Array.from({length:8}).map((_,i)=>(
                <tr key={i} className="animate-pulse">
                  {Array.from({length:6}).map((__,j)=>(
                    <td key={j} className="px-2 py-3"><div className="h-4 bg-gray-100 rounded w-40"/></td>
                  ))}
                </tr>
              ))}
              {!loading && error && (
                <tr>
                  <td colSpan={6} className="px-2 py-10 text-center">
                    <div className="inline-flex flex-col items-center gap-2">
                      <div className="text-rose-600 font-medium">Couldn’t load customers</div>
                      <button className="text-sm text-brand-700" onClick={()=>window.location.reload()}>Retry</button>
                    </div>
                  </td>
                </tr>
              )}
              {!loading && !error && items.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-2 py-10 text-center text-gray-500">
                    No results found.
                  </td>
                </tr>
              )}
              {!loading && !error && items.map((r)=>(
                <tr key={r.id} className="text-sm">
                  <td className="px-2 py-3 font-medium">{r.name}</td>
                  <td className="px-2 py-3">{r.company}</td>
                  <td className="px-2 py-3">{r.phone}</td>
                  <td className="px-2 py-3">{r.email}</td>
                  <td className="px-2 py-3">{r.country}</td>
                  <td className="px-2 py-3"><StatusBadge status={r.status}/></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between mt-6">
          <div className="text-sm text-gray-500">Showing data {(page-1)*PAGE_SIZE+1} to {Math.min(page*PAGE_SIZE, total)} of {totalEntriesDisplay} entries</div>
          <Pagination page={page} totalPages={totalPages} onPageChange={setPage}/>
        </div>
      </CardBody>
    </Card>
  )
}
