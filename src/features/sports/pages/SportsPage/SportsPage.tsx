import type { Metadata } from 'next'

import { EventsGrid } from '@/features/events'
import { Title } from '@/components'

import styles from './SportsPage.module.css'

export const sportsMetadata: Metadata = {
  title: 'Sports',
}

export const SportsPage = () => (
  <>
    <div className={styles.container}>
      <Title className={styles.title} variant="h1">
        Sports
      </Title>
    </div>
    <EventsGrid category="sports" />
  </>
)
