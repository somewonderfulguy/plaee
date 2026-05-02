'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { ComponentProps } from 'react'

import { cn } from '@/utils'

import styles from './Navigation.module.css'

type NavigationProps = ComponentProps<'nav'>

export const Navigation = (props: NavigationProps) => {
  const pathname = usePathname()

  return (
    <nav className={cn(styles.nav, props.className)} {...props}>
      <Link
        className={cn(styles.link, pathname === '/' && styles.active)}
        href="/"
      >
        All
      </Link>
      <Link
        className={cn(styles.link, pathname === '/politics' && styles.active)}
        href="/politics"
      >
        Politics
      </Link>
      <Link
        className={cn(styles.link, pathname === '/sports' && styles.active)}
        href="/sports"
      >
        Sports
      </Link>
      <Link
        className={cn(styles.link, pathname === '/crypto' && styles.active)}
        href="/crypto"
      >
        Crypto
      </Link>
    </nav>
  )
}
