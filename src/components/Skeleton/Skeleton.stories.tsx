import type { Meta, StoryObj } from '@storybook/nextjs-vite'

import { Skeleton } from './Skeleton'

const meta = {
  title: 'Components/Skeleton',
  component: Skeleton,
} satisfies Meta<typeof Skeleton>

export default meta
type Story = StoryObj<typeof meta>

export const Rectangle: Story = {
  args: {
    style: {
      width: 240,
      height: 120,
      borderRadius: 8,
    },
  },
}

export const Circle: Story = {
  render: () => (
    <div style={{ display: 'inline-block', padding: 8 }}>
      <Skeleton style={{ width: 80, height: 80, borderRadius: 999 }} />
    </div>
  ),
}

export const TextLines: Story = {
  render: () => (
    <div style={{ width: 360 }}>
      <Skeleton style={{ marginBottom: 12, borderRadius: 6, height: 20 }} />
      <Skeleton style={{ marginBottom: 10, borderRadius: 6, height: 16 }} />
      <Skeleton
        style={{ marginBottom: 10, borderRadius: 6, height: 16, width: '85%' }}
      />
      <Skeleton
        style={{ marginBottom: 10, borderRadius: 6, height: 16, width: '70%' }}
      />
    </div>
  ),
}
