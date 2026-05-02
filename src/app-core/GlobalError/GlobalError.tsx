'use client'
import { Inter } from 'next/font/google'

import styles from './GlobalError.module.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

type GlobalErrorProps = {
  error: Error & { digest?: string }
  unstable_retry: () => void
}

export const GlobalError = ({ error, unstable_retry }: GlobalErrorProps) => {
  return (
    <html lang="en">
      <body className={inter.variable}>
        <main className={styles.root}>
          <section className={styles.card}>
            <span className={styles.label}>Application error</span>
            <h1 className={styles.title}>Something went wrong</h1>
            <p className={styles.description}>
              The app ran into an unexpected issue. You can try to reload this
              section or come back later.
            </p>
            {error.digest && (
              <p className={styles.digest}>Error digest: {error.digest}</p>
            )}
            <button
              className={styles.button}
              type="button"
              onClick={() => unstable_retry()}
            >
              Try again
            </button>
          </section>
        </main>
      </body>
    </html>
  )
}
