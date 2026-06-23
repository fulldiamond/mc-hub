// src/components/version-card.tsx
'use client'

import React from 'react'
import Link from 'next/link'
import { MinecraftVersion } from '@/types'
import { formatDate } from '@/utils/formatting'
import { MinecraftBlock } from './minecraft-block'

interface VersionCardProps {
  version: MinecraftVersion
}

export const VersionCard: React.FC<VersionCardProps> = ({ version }) => {
  const getReleaseTypeColor = (type: string) => {
    switch (type) {
      case 'SNAPSHOT':
        return '#FFB347'
      case 'PRE_RELEASE':
        return '#FF6347'
      case 'RELEASE':
        return '#4CAF50'
      case 'BETA':
        return '#7C3AED'
      default:
        return '#8C8C8C'
    }
  }

  return (
    <Link href={`/changelogs/${version.id}`}>
      <div className="bg-minecraft-dark-gray border-4 border-minecraft-black p-4 hover:shadow-minecraft-lg transition-all cursor-pointer hover:-translate-y-1">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display text-lg text-minecraft-green">{version.versionNumber}</h3>
          <MinecraftBlock
            color={getReleaseTypeColor(version.releaseType)}
            size={24}
            className="text-xs"
          >
            {version.releaseType === 'SNAPSHOT' && 'SS'}
            {version.releaseType === 'PRE_RELEASE' && 'PR'}
            {version.releaseType === 'RELEASE' && 'R'}
            {version.releaseType === 'BETA' && 'B'}
          </MinecraftBlock>
        </div>

        <div className="mb-3">
          <p className="text-minecraft-light-gray text-sm mb-2">
            {formatDate(version.releaseDate)}
          </p>
          <p className="text-minecraft-light-gray text-xs">{version.edition}</p>
        </div>

        {version.description && (
          <p className="text-minecraft-stone text-xs line-clamp-2 mb-3">{version.description}</p>
        )}

        {version.highlights.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {version.highlights.slice(0, 3).map((highlight, idx) => (
              <span
                key={idx}
                className="bg-minecraft-purple bg-opacity-30 text-minecraft-green text-xs px-2 py-1 border border-minecraft-purple"
              >
                {highlight}
              </span>
            ))}
            {version.highlights.length > 3 && (
              <span className="text-minecraft-stone text-xs px-2 py-1">
                +{version.highlights.length - 3}
              </span>
            )}
          </div>
        )}
      </div>
    </Link>
  )
}
