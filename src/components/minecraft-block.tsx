// src/components/minecraft-block.tsx
'use client'

import React from 'react'

interface MinecraftBlockProps {
  color?: string
  size?: number
  shadow?: boolean
  hover?: boolean
  children?: React.ReactNode
  className?: string
}

export const MinecraftBlock: React.FC<MinecraftBlockProps> = ({
  color = '#4CAF50',
  size = 32,
  shadow = true,
  hover = false,
  children,
  className = '',
}) => {
  const shadowStyle = shadow ? {
    boxShadow: `0 4px 0 #0F0F0F, inset 0 2px 0 rgba(255,255,255,0.1)`,
  } : {}

  const hoverClass = hover ? 'hover:translate-y-1 transition-transform cursor-pointer' : ''

  return (
    <div
      className={`flex items-center justify-center font-minecraft font-bold text-white ${hoverClass} ${className}`}
      style={{
        width: size,
        height: size,
        backgroundColor: color,
        ...shadowStyle,
      }}
    >
      {children}
    </div>
  )
}
