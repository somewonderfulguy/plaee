import Image from 'next/image'

import styles from './MarketOutcomeRow.module.css'

export type MarketOutcomeRowProps = {
  name: string
  probability: number
  volume: number
  icon?: string
}

function getBarColor(pct: number) {
  if (pct >= 66) return '#5fbe82'
  if (pct >= 33) return '#e2a93b'
  return '#cb3131'
}

export const MarketOutcomeRow = ({
  name,
  probability,
  volume,
  icon,
}: MarketOutcomeRowProps) => (
  <div className={styles.row}>
    {icon && (
      <div className={styles.iconWrap}>
        <Image
          className={styles.icon}
          src={icon}
          alt={name}
          width={32}
          height={32}
        />
      </div>
    )}

    <div className={styles.content}>
      <div className={styles.header}>
        <p className={styles.name}>{name}</p>
        <p className={styles.percent}>{probability}%</p>
      </div>

      <div className={styles.barTrack}>
        <div
          className={styles.barFill}
          style={{
            width: `${Math.max(probability, 1)}%`,
            backgroundColor: getBarColor(probability),
          }}
        />
      </div>

      <p className={styles.volume}>
        <span suppressHydrationWarning>${volume?.toLocaleString()}</span> Vol.
      </p>
    </div>
  </div>
)
