import React from 'react'
import { Button as AntButton, ButtonProps as AntButtonProps } from 'antd'
import styles from './Button.module.css'
import cn from 'classnames'

export type ButtonCustomType = 'accent' | 'customIcon'

interface CustomButtonProps extends AntButtonProps {
  buttonCustomType?: ButtonCustomType
}

const Button: React.FC<CustomButtonProps> = ({
  buttonCustomType,
  children,
  className,
  ...props
}) => {
  const typeClass = buttonCustomType ? styles[buttonCustomType] : '';

  const mergedClassName = [
    styles.base,
    typeClass,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <AntButton
      {...props}
      className={cn(mergedClassName)}
    >
      {children}
    </AntButton>
  )
}

Button.displayName = 'CustomButton';

export default Button;