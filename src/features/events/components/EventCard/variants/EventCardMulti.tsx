import Image from 'next/image'
import Link from 'next/link'

import styles from './EventCardMulti.module.css'

type MultiMarket = {
  id: string
  slug: string
  groupItemTitle: string
  outcomePrices: string
}

export type EventCardMultiProps = {
  icon: string
  title: string
  slug: string
  volume: number
  markets: MultiMarket[]
}

const MarketRow = ({
  market,
  eventSlug,
}: {
  market: MultiMarket
  eventSlug: string
}) => {
  const prices: string[] = JSON.parse(market.outcomePrices)
  const chancePercent = Math.round(parseFloat(prices[0]) * 100)

  return (
    <div className={styles.marketRow}>
      <div className={styles.marketName}>
        <div className={styles.marketNameInner}>
          <Link
            className={styles.marketNameLink}
            href={`/event/${eventSlug}/${market.slug}`}
          >
            <p className={styles.marketNameText}>{market.groupItemTitle}</p>
          </Link>
        </div>
      </div>

      <div className={styles.marketActions}>
        <div className={styles.marketActionsInner}>
          <p className={styles.marketPercent}>{chancePercent}%</p>
          <Link
            className={styles.btnYes}
            href={`/event/${eventSlug}?marketSlug=${market.slug}&outcomeIndex=0`}
          >
            <span className={styles.btnLabel}>Yes</span>
            <span className={styles.btnHoverLabel}>{chancePercent}%</span>
          </Link>
          <Link
            className={styles.btnNo}
            href={`/event/${eventSlug}?marketSlug=${market.slug}&outcomeIndex=1`}
          >
            <span className={styles.btnLabel}>No</span>
            <span className={styles.btnHoverLabel}>{100 - chancePercent}%</span>
          </Link>
        </div>
      </div>
    </div>
  )
}

export const EventCardMulti = ({
  icon,
  title,
  slug,
  volume,
  markets,
}: EventCardMultiProps) => {
  const visibleMarkets = markets.slice(0, 2)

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

        <div className={styles.titleWrap}>
          <div className={styles.titleInner}>
            <Link className={styles.titleLink} href={`/event/${slug}`}>
              <div className={styles.titleLinkInner}>
                <h3 className={styles.title}>{title}</h3>
              </div>
            </Link>
          </div>
        </div>
      </div>

      <div className={styles.footer}>
        <div className={styles.markets}>
          {visibleMarkets.map((market) => (
            <MarketRow key={market.id} market={market} eventSlug={slug} />
          ))}
        </div>

        <div className={styles.meta}>
          <div className={styles.metaInner}>
            <div className={styles.volume}>
              <p>
                <span className={styles.volumeAmount} suppressHydrationWarning>
                  ${volume.toLocaleString()}
                </span>{' '}
                Vol.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
