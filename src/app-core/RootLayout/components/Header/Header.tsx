import { Navigation } from '../Navigation'
import { Logo } from './assets'
import styles from './Header.module.css'

export const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.headerInner}>
        <div className={styles.top}>
          <Logo className={styles.logo} />
        </div>
        <Navigation />
      </div>
    </header>
  )
}
