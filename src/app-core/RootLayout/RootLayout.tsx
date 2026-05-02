import type { ReactNode } from 'react'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'

import '@/styles/reset.css'
import '@/styles/global.css'

import { Header } from './components'
import { Providers } from '../Providers'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

export const rootMetadata: Metadata = {
  title: {
    template: '%s | Plaee test',
    default: 'Plaee test',
  },
}

type Props = {
  children: ReactNode
}

export const RootLayout = ({ children }: Props) => (
  <html lang="en">
    <body
      className={inter.variable}
      style={{ fontFamily: 'inter, "Inter Fallback", sans-serif' }}
    >
      <Providers>
        <Header />
        {children}
      </Providers>
    </body>
  </html>
)
