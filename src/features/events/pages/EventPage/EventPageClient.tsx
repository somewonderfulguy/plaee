'use client'

import Image from 'next/image'

import { Title, ErrorMessage } from '@/components'
import { safeJsonParse } from '@/utils'

import { type Event, useEvent } from '../../api'
import { MarketOutcomeRow } from '../../components/MarketOutcomeRow'
import styles from './EventPageClient.module.css'

const selectEventPage = (data: Event) => ({
  title: data.title,
  image: data.image,
  markets: data.markets
    .filter((m) => m.outcomePrices)
    .map((m) => ({
      id: m.id,
      name: m.groupItemTitle || m.question,
      probability: Math.round(
        parseFloat(safeJsonParse(m.outcomePrices, [])[0]) * 100,
      ),
      volume: m.volumeNum,
      icon: m.icon || m.image,
    }))
    .sort((a, b) => b.probability - a.probability),
})

type Props = {
  id: string
  initialEvent: Event
  pollingFn: () => Promise<Event>
}

export const EventPageClient = ({ id, initialEvent, pollingFn }: Props) => {
  const { data, isError, refetch } = useEvent(id, {
    initialData: initialEvent,
    queryFn: pollingFn,
    refetchInterval: 3000,
    select: selectEventPage,
  })

  if (isError) {
    return (
      <ErrorMessage
        title="Failed to load event"
        message="Please try again later"
        onRetry={refetch}
      />
    )
  }

  const { title, image, markets } = data!

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className={styles.eventIconWrap}>
          <Image
            className={styles.eventIcon}
            src={image}
            alt={title}
            width={64}
            height={64}
          />
        </div>
        <Title className={styles.title}>{title}</Title>
      </div>

      <div className={styles.markets}>
        {markets.map((market) => (
          <MarketOutcomeRow
            key={market.id}
            name={market.name}
            probability={market.probability}
            volume={market.volume}
            icon={market.icon}
          />
        ))}
      </div>
    </div>
  )
}
