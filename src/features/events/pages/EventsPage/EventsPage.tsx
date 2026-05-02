import type { Metadata } from 'next'

import { Title } from '@/components'

import { EventsGrid } from '../../components/EventsGrid/EventsGrid'
import styles from './EventsPage.module.css'

export const eventsMetadata: Metadata = {
  title: 'Events | Plaee Test',
}

export const EventsPage = () => (
  <>
    <div className={styles.container}>
      <Title className={styles.title} variant="h1">
        Events
      </Title>
    </div>
    <EventsGrid />
  </>
)
