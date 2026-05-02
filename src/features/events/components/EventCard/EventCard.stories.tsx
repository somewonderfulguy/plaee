import type { Meta, StoryObj } from '@storybook/nextjs-vite'

import { binaryEvent, gameEvent, multiEvent } from './EventCard.stories.mock'
import { EventCard } from './EventCard'

const meta: Meta<typeof EventCard> = {
  component: EventCard,
  decorators: [
    (Story) => (
      <div style={{ width: '315px' }}>
        <Story />
      </div>
    ),
  ],
}

export default meta
type Story = StoryObj<typeof EventCard>

export const Binary: Story = {
  args: {
    event: binaryEvent,
  },
}

export const Multi: Story = {
  args: {
    event: multiEvent,
  },
}

export const Game: Story = {
  args: {
    event: gameEvent,
  },
}
