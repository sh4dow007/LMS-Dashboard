import Badge from './Badge'
import type { Status } from '../types'

export default function StatusBadge({ status }: { status: Status }) {
  const isActive = status === 'Active'
  return (
    <Badge className={isActive ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}>
      {status}
    </Badge>
  )
}
