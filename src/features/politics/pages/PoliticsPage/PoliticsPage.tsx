import type { Metadata } from 'next'

import { EventsGrid } from '@/features/events'
import { Title } from '@/components'

import styles from './PoliticsPage.module.css'

export const politicsMetadata: Metadata = {
  title: 'Politics',
}

export const PoliticsPage = () => (
  <>
    <div className={styles.container}>
      <Title className={styles.title} variant="h1">
        Politics
      </Title>
    </div>
    <EventsGrid category="politics" />
  </>
)
