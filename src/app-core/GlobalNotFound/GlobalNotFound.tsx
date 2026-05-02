import Link from 'next/link'

import styles from './GlobalNotFound.module.css'

export const GlobalNotFound = () => {
  return (
    <main className={styles.root}>
      <section className={styles.card}>
        <span className={styles.code}>404</span>
        <h1 className={styles.title}>Page not found</h1>
        <p className={styles.description}>
          The page you are looking for does not exist or has been moved.
        </p>
        <Link className={styles.link} href="/">
          Back to home
        </Link>
      </section>
    </main>
  )
}
