import type { Metadata } from 'next'
import { EventsGrid } from '@/features/events'

import { Title } from '@/components'

import styles from './CryptoPage.module.css'

export const cryptoMetadata: Metadata = {
  title: 'Crypto',
}

export const CryptoPage = () => (
  <>
    <div className={styles.container}>
      <Title className={styles.title} variant="h1">
        Crypto
      </Title>
    </div>
    <EventsGrid category="crypto" />
  </>
)
