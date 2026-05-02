import type { ComponentProps } from 'react'

import { cn } from '@/utils'

import type { EventListItem, Market } from '../../api/eventsTypes'
import { EventCardBinary, EventCardGame, EventCardMulti } from './variants'
import styles from './EventCard.module.css'

type EventCardVariant = 'binary' | 'multi' | 'game'

export type EventCardProps = ComponentProps<'div'> & {
  event: EventListItem
}

function resolveVariant(markets: Market[]): EventCardVariant {
  if (markets.length === 1) return 'binary'
  if (markets.length === 2 && markets.every((m) => m.seriesColor)) return 'game'
  return 'multi'
}

function renderVariant(event: EventListItem) {
  const markets = event.markets.filter((m) => m.outcomePrices)
  const variant = resolveVariant(markets)

  switch (variant) {
    case 'binary':
      return (
        <EventCardBinary
          icon={event.icon}
          title={event.title}
          slug={event.slug}
          volume={event.volume}
          market={markets[0]}
        />
      )
    case 'multi':
      return (
        <EventCardMulti
          icon={event.icon}
          title={event.title}
          slug={event.slug}
          volume={event.volume}
          markets={markets}
        />
      )
    case 'game':
      return (
        <EventCardGame
          slug={event.slug}
          volume={event.volume}
          home={markets[0]}
          away={markets[1]}
          tag={event.tags[0]}
        />
      )
  }
}

export const EventCard = ({ event, className, ...props }: EventCardProps) => (
  <div className={cn(styles.card, className)} {...props}>
    {renderVariant(event)}
  </div>
)
