import type { Metadata } from 'next'
import { Suspense } from 'react'

import { Skeleton } from '@/components'

import { getEventBySlug } from '../../api'
import { EventPageClient } from './EventPageClient'
import styles from './EventPage.module.css'

export const generateEventMetadata = async ({
  params,
}: EventPageProps): Promise<Metadata> => {
  const { id } = await params
  const event = await getEventBySlug(id)

  return {
    title: event.title,
  }
}

type EventPageProps = {
  params: Promise<{ id: string }>
}

export const EventPage = async ({ params }: EventPageProps) => {
  const { id } = await params

  return (
    <div className={styles.container}>
      <div className={styles.inner}>
        <Suspense
          fallback={
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 24,
                paddingBlock: 16,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <Skeleton style={{ width: 64, height: 64, borderRadius: 8 }} />
                <Skeleton style={{ height: 24, width: 300 }} />
              </div>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                  maxWidth: 700,
                }}
              >
                {Array.from({ length: 4 }).map((_, i) => (
                  <Skeleton key={i} style={{ height: 80, borderRadius: 8 }} />
                ))}
              </div>
            </div>
          }
        >
          <EventPageImpl id={id} />
        </Suspense>
      </div>
    </div>
  )
}

type EventPageImplProps = {
  id: string
}

export const EventPageImpl = async ({ id }: EventPageImplProps) => {
  const initialEvent = await getEventBySlug(id)

  return (
    <EventPageClient
      id={id}
      initialEvent={initialEvent}
      pollingFn={async () => {
        'use server'
        return getEventBySlug(id)
      }}
    />
  )
}
