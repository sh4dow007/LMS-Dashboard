import Input from './Input'
import { Search } from 'lucide-react'

export default function Topbar() {
  return (
    <div className="flex items-center justify-between py-6 px-6">
      <div className="text-2xl font-semibold">Hello <span className="text-brand-700">Evano</span> 👋,</div>
      <div className="w-80">
        <Input placeholder="Search" leftIcon={<Search size={16} />} />
      </div>
    </div>
  )
}
