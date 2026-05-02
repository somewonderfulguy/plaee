import { Suspense } from 'react'

import { Skeleton } from '@/components'

import { getEvents } from '../../api'
import { EventsGridClient } from './EventsGridClient'
import type { Category } from '../../types'
import styles from './EventsGrid.module.css'

export type EventsGridProps = {
  category?: Category
}

export const EventsGrid = ({ category }: EventsGridProps) => (
  <Suspense
    fallback={
      <div className={styles.container}>
        <div className={styles.grid}>
          {Array.from({ length: 12 }).map((_, index) => (
            <Skeleton
              key={index}
              style={{ height: 180, borderRadius: 'calc(.7rem + 4px)' }}
            />
          ))}
        </div>
      </div>
    }
  >
    <EventsGridImpl category={category} />
  </Suspense>
)

const EventsGridImpl = async ({ category }: EventsGridProps) => {
  const events = await getEvents(category === 'all' ? undefined : category)

  return (
    <div className={styles.container}>
      <div className={styles.grid}>
        <EventsGridClient
          initialEvents={events}
          category={category ?? 'all'}
          pollingFn={async () => {
            'use server'
            return getEvents(category === 'all' ? undefined : category)
          }}
        />
      </div>
    </div>
  )
}
