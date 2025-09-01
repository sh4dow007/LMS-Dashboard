import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '../lib/cn'

function range(start: number, end: number) {
  return Array.from({ length: end - start + 1 }, (_, i) => start + i)
}

function pagination(current: number, total: number) {
  if (total <= 7) return range(1, total).map(n => String(n))
  if (current <= 4) return [...range(1,5).map(String), '…', String(total)]
  if (current >= total - 3) return ['1','…', ...range(total-4, total).map(String)]
  return ['1','…', String(current-1), String(current), String(current+1), '…', String(total)]
}

export default function Pagination({ page, totalPages, onPageChange }: { page: number, totalPages: number, onPageChange: (p: number)=>void }) {
  const items = pagination(page, totalPages)
  return (
    <div className="flex items-center gap-2">
      <button className="p-2 rounded-md hover:bg-gray-100 disabled:opacity-40" disabled={page===1} onClick={()=>onPageChange(page-1)} aria-label="Previous page"><ChevronLeft size={16}/></button>
      <div className="flex items-center gap-1 scrollbar-thin overflow-x-auto max-w-[400px]">
        {items.map((it, idx) => it === '…' ? (
          <span key={idx} className="px-2 text-gray-400">…</span>
        ) : (
          <button key={idx} onClick={()=>onPageChange(Number(it))} className={cn('w-8 h-8 rounded-md grid place-items-center text-sm', Number(it)===page ? 'bg-brand-600 text-white' : 'hover:bg-gray-100 text-gray-700')}>
            {it}
          </button>
        ))}
      </div>
      <button className="p-2 rounded-md hover:bg-gray-100 disabled:opacity-40" disabled={page===totalPages} onClick={()=>onPageChange(page+1)} aria-label="Next page"><ChevronRight size={16}/></button>
    </div>
  )
}
