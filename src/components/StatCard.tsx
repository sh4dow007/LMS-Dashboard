import { Card } from './Card'
import { TrendingUp, TrendingDown, Users, UserPlus, MonitorSmartphone } from 'lucide-react'
import AvatarStack from './AvatarStack'

export function StatsStrip({ totalCustomers, members, trendCustomers, trendMembers, activeNow, activeNames } : { totalCustomers: number, members: number, trendCustomers: number, trendMembers: number, activeNow: number, activeNames: string[] }) {
  return (
    <div className="grid grid-cols-3 gap-4 px-6">
      <Card className="p-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-emerald-50 grid place-items-center text-emerald-600">
            <Users size={18} />
          </div>
          <div className="text-sm text-gray-500">Total Customers</div>
        </div>
        <div className="mt-2 flex items-center gap-3">
          <div className="text-2xl font-semibold">{totalCustomers.toLocaleString()}</div>
          <div className={`inline-flex items-center gap-1 text-xs ${trendCustomers >=0 ? 'text-emerald-600' : 'text-rose-600'}`}>
            {trendCustomers >= 0 ? <TrendingUp size={14}/> : <TrendingDown size={14}/>}
            {Math.abs(trendCustomers)}% this month
          </div>
        </div>
      </Card>
      <Card className="p-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-emerald-50 grid place-items-center text-emerald-600">
            <UserPlus size={18} />
          </div>
          <div className="text-sm text-gray-500">Members</div>
        </div>
        <div className="mt-2 flex items-center gap-3">
          <div className="text-2xl font-semibold">{members.toLocaleString()}</div>
          <div className={`inline-flex items-center gap-1 text-xs ${trendMembers >=0 ? 'text-emerald-600' : 'text-rose-600'}`}>
            {trendMembers >= 0 ? <TrendingUp size={14}/> : <TrendingDown size={14}/>}
            {Math.abs(trendMembers)}% this month
          </div>
        </div>
      </Card>
      <Card className="p-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-emerald-50 grid place-items-center text-emerald-600">
            <MonitorSmartphone size={18} />
          </div>
          <div className="text-sm text-gray-500">Active Now</div>
        </div>
        <div className="mt-2 flex items-center justify-between">
          <div className="text-2xl font-semibold">{activeNow.toLocaleString()}</div>
          <AvatarStack names={activeNames} />
        </div>
      </Card>
    </div>
  )
}
