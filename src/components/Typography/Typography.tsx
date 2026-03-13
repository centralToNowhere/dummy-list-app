import React, { ReactNode } from 'react'
import styles from './Typography.module.scss'

export type TypographyVariant =
  | 'heading1'
  | 'heading2'
  | 'heading3'
  | 'heading4'
  | 'heading5'
  | 'subtitle1'
  | 'subtitle2'
  | 'subtitle3'
  | 'subtitle4'
  | 'subtitle5'
  | 'subtitle6'
  | 'paragraph'
  | 'inputPlaceholder'
  | 'inputText'

interface TypographyProps {
  variant: TypographyVariant
  children: ReactNode
  className?: string
  component?: React.ElementType
}

/**
 * Typography component for applying consistent text styles across the application.
 * Styles are defined in Typography.module.css and use CSS variables for colors.
 *
 * @example
 * <Typography variant="heading1">Main Title</Typography>
 * <Typography variant="subtitle1" component="p">Subtitle</Typography>
 * <Typography variant="heading1" component="h1">Heading</Typography>
 */
export const Typography: React.FC<TypographyProps> = ({
  variant,
  children,
  className = '',
  component: Component = 'span',
}) => {
  const variantClass = styles[variant] || ''
  const combinedClassName = `${variantClass} ${className}`.trim()

  return <Component className={combinedClassName}>{children}</Component>
}

Typography.displayName = 'CustomTypography'
