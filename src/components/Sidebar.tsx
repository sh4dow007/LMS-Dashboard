import { LayoutDashboard, ShoppingBag, Users2, Wallet, Megaphone, HelpCircle } from 'lucide-react'
import { cn } from '../lib/cn'

const items = [
  { icon: LayoutDashboard, label: 'Dashboard' },
  { icon: ShoppingBag, label: 'Product' },
  { icon: Users2, label: 'Customers', active: true },
  { icon: Wallet, label: 'Income' },
  { icon: Megaphone, label: 'Promote' },
  { icon: HelpCircle, label: 'Help' },
]

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white h-screen sticky top-0 flex flex-col border-r border-gray-100">
      <div className="px-6 py-5 text-xl font-semibold">Dashboard<span className="text-gray-400 text-sm align-super ml-1">.v01</span></div>
      <nav className="px-3 mt-2 flex-1">
        {items.map(({ icon: Icon, label, active }) => (
          <div key={label} className={cn('flex items-center gap-3 px-3 py-2.5 rounded-xl text-gray-600 hover:bg-gray-50 cursor-default', active && 'bg-brand-600 text-white hover:bg-brand-600')}>
            <Icon size={18} />
            <span className="text-sm">{label}</span>
            {active && <span className="ml-auto text-xs opacity-80">•</span>}
          </div>
        ))}
      </nav>
      <div className="px-4 pb-6 mt-auto">
        <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50">
          <img src="https://i.pravatar.cc/40?img=8" className="w-8 h-8 rounded-full" />
          <div className="text-sm">
            <div className="font-medium">Evano</div>
            <div className="text-gray-500">Project Manager</div>
          </div>
        </div>
      </div>
    </aside>
  )
}
