import { ComponentProps } from 'react'

import { cn } from '@/utils'

import styles from './Title.module.css'

export type TitleProps = ComponentProps<'h1'> & {
  variant?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
}

export const Title = ({ variant = 'h1', className, ...props }: TitleProps) => {
  const Tag = variant
  return <Tag {...props} className={cn(styles.title, className)} />
}
