import { Skeleton } from '@/components'

import styles from './EventPageSkeleton.module.css'

export const EventPageSkeleton = () => (
  <div className={styles.page}>
    <div className={styles.header}>
      <Skeleton className={styles.skeletonIcon} />
      <Skeleton className={styles.skeletonTitle} />
    </div>
    <div className={styles.markets}>
      {Array.from({ length: 4 }).map((_, i) => (
        <Skeleton key={i} className={styles.skeletonMarket} />
      ))}
    </div>
  </div>
)
