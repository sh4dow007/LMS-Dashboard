import type { Meta, StoryObj } from '@storybook/react'
import Input from './Input'
import { Search } from 'lucide-react'

const meta: Meta<typeof Input> = { title: 'DS/Input', component: Input }
export default meta
type Story = StoryObj<typeof Input>

export const Default: Story = { args: { placeholder: 'Search' } }
export const WithIcon: Story = { args: { placeholder: 'Search', leftIcon: <Search size={16}/> } }
