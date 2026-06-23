// src/components/record-card.tsx
'use client'

import React from 'react'
import { WorldRecord } from '@/types'
import { formatDate, formatRelativeDate } from '@/utils/formatting'

interface RecordCardProps {
  record: WorldRecord
  rank?: number
}

export const RecordCard: React.FC<RecordCardProps> = ({ record, rank }) => {
  const getMedalColor = (place: number) => {
    if (place === 1) return '#FFD700' // Gold
    if (place === 2) return '#C0C0C0' // Silver
    if (place === 3) return '#CD7F32' // Bronze
    return '#8C8C8C'
  }

  return (
    <div className="bg-minecraft-dark-gray border-4 border-minecraft-black p-4 hover:shadow-minecraft-lg transition-all">
      <div className="flex items-start gap-4">
        {rank && (
          <div
            className="font-display text-2xl text-center w-12 h-12 flex items-center justify-center border-2"
            style={{ backgroundColor: getMedalColor(rank), borderColor: '#0F0F0F' }}
          >
            {rank}
          </div>
        )}

        <div className="flex-1">
          <div className="flex justify-between items-start mb-2">
            <div>
              <h3 className="font-display text-lg text-minecraft-green">{record.player}</h3>
              <p className="text-minecraft-stone text-xs">{record.category}</p>
            </div>
            <div className="text-right">
              <p className="font-display text-xl text-minecraft-green">{record.timeDisplay}</p>
              <p className="text-minecraft-light-gray text-xs">{formatRelativeDate(record.date)}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-3 text-xs text-minecraft-stone">
            <span className="border border-minecraft-purple px-2 py-1">v{record.version}</span>
            {record.seed && <span className="border border-minecraft-purple px-2 py-1">Seed: {record.seed}</span>}
            {record.isWorldRecord && (
              <span className="border-2 border-minecraft-green text-minecraft-green px-2 py-1 font-bold">
                WORLD RECORD
              </span>
            )}
          </div>

          {record.videoUrl && (
            <a
              href={record.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-minecraft-purple text-white px-3 py-1 text-xs font-display hover:bg-minecraft-end-purple transition-colors border-2 border-minecraft-black"
            >
              View Proof
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
