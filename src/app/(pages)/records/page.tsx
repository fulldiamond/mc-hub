// src/app/(pages)/records/page.tsx
'use client'

import React, { useState, useEffect } from 'react'
import { RecordCard } from '@/components/record-card'
import { WorldRecord, RecordCategory } from '@/types'
import { apiClient } from '@/utils/api'
import { RECORD_CATEGORIES } from '@/lib/constants'

export default function RecordsPage() {
  const [records, setRecords] = useState<WorldRecord[]>([])
  const [loading, setLoading] = useState(true)
  const [category, setCategory] = useState<RecordCategory>('ANY_PERCENT')

  useEffect(() => {
    const fetchRecords = async () => {
      try {
        const response = await apiClient.get('/records', {
          params: { category, limit: 50 },
        })
        setRecords(response.data.data)
      } catch (error) {
        console.error('Error fetching records:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchRecords()
  }, [category])

  return (
    <div className="min-h-screen bg-minecraft-black">
      {/* Header */}
      <div className="bg-minecraft-dark-gray border-b-4 border-minecraft-black py-8">
        <div className="container-minecraft">
          <h1 className="text-4xl font-display text-minecraft-green mb-2">WORLD RECORDS</h1>
          <p className="text-minecraft-light-gray">Records mondiaux de speedrun Minecraft</p>
        </div>
      </div>

      {/* Categories Filter */}
      <div className="bg-minecraft-dark-gray border-b-4 border-minecraft-black py-6 sticky top-0 z-40">
        <div className="container-minecraft">
          <div className="flex gap-2 flex-wrap">
            {RECORD_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setCategory(cat.id as RecordCategory)}
                className={`px-4 py-2 border-3 font-display text-sm transition-all ${
                  category === cat.id
                    ? 'bg-minecraft-green text-minecraft-black border-minecraft-black'
                    : 'bg-minecraft-dark-gray text-minecraft-green border-minecraft-green hover:bg-minecraft-purple'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container-minecraft py-12">
        {loading ? (
          <div className="text-center py-12">
            <p className="text-minecraft-light-gray animate-pulse">Chargement des records...</p>
          </div>
        ) : (
          <div className="space-y-4">
            {records.map((record, idx) => (
              <RecordCard key={record.id} record={record} rank={idx + 1} />
            ))}
          </div>
        )}

        {!loading && records.length === 0 && (
          <div className="text-center py-12">
            <p className="text-minecraft-stone">Aucun record trouvé dans cette catégorie</p>
          </div>
        )}
      </div>
    </div>
  )
}
