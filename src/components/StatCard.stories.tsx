import type { Meta, StoryObj } from '@storybook/react'
import { StatsStrip } from './StatCard'

const meta: Meta<typeof StatsStrip> = { title: 'DS/StatsStrip', component: StatsStrip }
export default meta
type Story = StoryObj<typeof StatsStrip>

export const Example: Story = {
  args: { totalCustomers: 5423, members: 1893, trendCustomers: 16, trendMembers: -1, activeNow: 189, activeNames: ['Jane Cooper','Floyd Miles','Ronald Richards','Marvin McKinney'] }
}
