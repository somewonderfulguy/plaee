import Image from 'next/image'
import Link from 'next/link'
import { CSSProperties } from 'react'

import styles from './EventCardGame.module.css'

type GameTeam = {
  icon: string
  groupItemTitle: string
  outcomePrices: string
  seriesColor: string
}

type GameTag = {
  slug: string
  label: string
}

export type EventCardGameProps = {
  slug: string
  volume: number
  home: GameTeam
  away: GameTeam
  tag?: GameTag
}

export const EventCardGame = ({
  slug,
  volume,
  home,
  away,
  tag,
}: EventCardGameProps) => {
  const homePrices: string[] = JSON.parse(home.outcomePrices)
  const awayPrices: string[] = JSON.parse(away.outcomePrices)
  const homePercent = Math.round(parseFloat(homePrices[0]) * 100)
  const awayPercent = Math.round(parseFloat(awayPrices[0]) * 100)

  return (
    <div className={styles.root}>
      <Link className={styles.teamsLink} href={`/event/${slug}`}>
        <div className={styles.teamRow}>
          <div className={styles.teamInfo}>
            <div className={styles.teamIconWrap}>
              <Image
                className={styles.teamIcon}
                src={home.icon}
                alt=""
                width={32}
                height={32}
              />
            </div>
            <p className={styles.teamName}>{home.groupItemTitle}</p>
          </div>
          <p className={styles.teamPercent}>{homePercent}%</p>
        </div>

        <div className={styles.teamRow}>
          <div className={styles.teamInfo}>
            <div className={styles.teamIconWrap}>
              <Image
                className={styles.teamIcon}
                src={away.icon}
                alt=""
                width={32}
                height={32}
              />
            </div>
            <p className={styles.teamName}>{away.groupItemTitle}</p>
          </div>
          <p className={styles.teamPercent}>{awayPercent}%</p>
        </div>
      </Link>

      <div className={styles.footer}>
        <div className={styles.buttons}>
          <Link
            className={styles.teamBtn}
            href={`/event/${slug}?outcomeIndex=0`}
          >
            <div className={styles.teamBtnContent}>
              <p
                className={styles.teamBtnLabel}
                style={{ '--_btn-color': home.seriesColor } as CSSProperties}
              >
                {home.groupItemTitle}
              </p>
            </div>
            <div
              className={styles.teamBtnBg}
              style={{ backgroundColor: home.seriesColor }}
            />
          </Link>
          <Link
            className={styles.teamBtn}
            href={`/event/${slug}?outcomeIndex=1`}
          >
            <div className={styles.teamBtnContent}>
              <p
                className={styles.teamBtnLabel}
                style={{ '--_btn-color': away.seriesColor } as CSSProperties}
              >
                {away.groupItemTitle}
              </p>
            </div>
            <div
              className={styles.teamBtnBg}
              style={{ backgroundColor: away.seriesColor }}
            />
          </Link>
        </div>

        <div className={styles.meta}>
          <div className={styles.metaInner}>
            <div className={styles.metaLeft}>
              <p>
                <span className={styles.volumeAmount} suppressHydrationWarning>
                  ${volume.toLocaleString()}
                </span>{' '}
                Vol.
              </p>
              {tag && (
                <>
                  <span className={styles.separator}>·</span>
                  <Link className={styles.tagLink} href={`/sports/${tag.slug}`}>
                    {tag.label}
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
