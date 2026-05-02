import Image from 'next/image'
import Link from 'next/link'

import styles from './EventCardBinary.module.css'

type BinaryMarket = {
  outcomes: string
  outcomePrices: string
}

export type EventCardBinaryProps = {
  icon: string
  title: string
  slug: string
  volume: number
  market: BinaryMarket
}

const GAUGE_R = 29
const GAUGE_START_DEG = 170
const GAUGE_END_DEG = 370
const GAUGE_TOTAL_DEG = GAUGE_END_DEG - GAUGE_START_DEG

function pointAt(deg: number) {
  const rad = (deg * Math.PI) / 180
  return { x: GAUGE_R * Math.cos(rad), y: GAUGE_R * Math.sin(rad) }
}

function describeArc(startDeg: number, endDeg: number) {
  const s = pointAt(startDeg)
  const e = pointAt(endDeg % 360)
  const large = endDeg - startDeg > 180 ? 1 : 0
  return `M ${s.x} ${s.y} A ${GAUGE_R} ${GAUGE_R} 0 ${large} 1 ${e.x} ${e.y}`
}

function getFillColor(pct: number) {
  if (pct >= 66) return '#5fbe82'
  if (pct >= 33) return 'lab(72.7183% 31.8672 97.9407)'
  return '#cb3131'
}

const trackPath = describeArc(GAUGE_START_DEG, GAUGE_END_DEG)
const svgBottom = GAUGE_R * Math.sin((GAUGE_START_DEG * Math.PI) / 180)
const svgHeight = GAUGE_R + svgBottom

export const EventCardBinary = ({
  icon,
  title,
  slug,
  volume,
  market,
}: EventCardBinaryProps) => {
  const outcomes: string[] = JSON.parse(market.outcomes)
  const prices: string[] = JSON.parse(market.outcomePrices)
  const chancePercent = Math.round(parseFloat(prices[0]) * 100)

  const fillEndDeg = GAUGE_START_DEG + (chancePercent / 100) * GAUGE_TOTAL_DEG
  const fillPath =
    chancePercent > 0 ? describeArc(GAUGE_START_DEG, fillEndDeg) : undefined

  return (
    <div className={styles.root}>
      <div className={styles.header}>
        <div className={styles.iconWrap}>
          <Image
            className={styles.icon}
            src={icon}
            alt={`${title} card icon`}
            width={64}
            height={64}
          />
        </div>

        <div className={styles.titleRow}>
          <div className={styles.titleWrap}>
            <Link className={styles.titleLink} href={`/event/${slug}`}>
              <h3 className={styles.title}>{title}</h3>
            </Link>
          </div>

          <div className={styles.gaugeWrap}>
            <div className={styles.gaugeInner}>
              <svg
                width={GAUGE_R * 2}
                height={svgHeight}
                viewBox={`-${GAUGE_R} -${GAUGE_R} ${GAUGE_R * 2} ${svgHeight}`}
                style={{ overflow: 'visible' }}
              >
                <path
                  d={trackPath}
                  fill="none"
                  stroke="#2e3841"
                  strokeWidth={4.5}
                  strokeLinecap="round"
                />
                {fillPath && (
                  <path
                    d={fillPath}
                    fill="none"
                    stroke={getFillColor(chancePercent)}
                    strokeWidth={4.5}
                    strokeLinecap="round"
                  />
                )}
              </svg>
              <div className={styles.gaugeLabels}>
                <p className={styles.gaugePercent}>{chancePercent}%</p>
                <p className={styles.gaugeLabel}>chance</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.footer}>
        <div className={styles.buttons}>
          <Link
            className={styles.btnYes}
            href={`/event/${slug}?outcomeIndex=0`}
          >
            <span className={styles.btnLabel}>{outcomes[0]}</span>
          </Link>
          <Link className={styles.btnNo} href={`/event/${slug}?outcomeIndex=1`}>
            <span className={styles.btnLabel}>{outcomes[1]}</span>
          </Link>
        </div>

        <div className={styles.meta}>
          <div className={styles.volume}>
            <p>
              <span suppressHydrationWarning>${volume.toLocaleString()}</span>{' '}
              Vol.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
