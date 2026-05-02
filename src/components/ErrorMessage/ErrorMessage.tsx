import { ComponentProps } from 'react'

import { cn } from '@/utils'

import styles from './ErrorMessage.module.css'

export type ErrorMessageProps = Omit<
  ComponentProps<'div'>,
  'children' | 'title'
> & {
  onRetry?: () => void
  title?: string
  message?: string
}

export const ErrorMessage = ({
  className,
  onRetry,
  title,
  message,
}: ErrorMessageProps) => (
  <div className={cn(styles.error, className)}>
    <h3 className={styles.errorTitle}>{title || 'Something went wrong'}</h3>
    <p className={styles.errorText}>
      {message || 'Something went wrong. Please try again.'}
    </p>
    <button
      type="button"
      onClick={() => onRetry?.()}
      className={styles.errorButton}
    >
      Retry
    </button>
  </div>
)
