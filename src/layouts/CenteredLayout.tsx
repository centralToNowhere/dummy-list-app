import React from 'react'
import { colors } from '@/theme/Primary/colors'

export const CenteredLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div 
      className="centered-layout w-full h-screen flex items-center justify-center"
      style={{ backgroundColor: colors.background.light }}
    >
      {children}
    </div>
  )
}
