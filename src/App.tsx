import Sidebar from './components/Sidebar'
import Topbar from './components/Topbar'
import { StatsStrip } from './components/StatCard'
import CustomersTable from './components/CustomersTable'
import data from './data/mockCustomers.json'

export default function App() {
  const customers = data as any[]
  const activeCount = customers.filter(c => c.status === 'Active').length
  const names = customers.slice(0,6).map(c => c.name)

  return (
    <div className="flex bg-[#f5f7fb] min-h-screen">
      <Sidebar />
      <main className="flex-1 soft-panel">
        <Topbar />
        <StatsStrip
          totalCustomers={5423}
          members={1893}
          trendCustomers={16}
          trendMembers={-1}
          activeNow={189}
          activeNames={names}
        />
        <CustomersTable />
      </main>
    </div>
  )
}
