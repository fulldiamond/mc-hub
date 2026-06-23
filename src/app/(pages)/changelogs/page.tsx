// src/app/(pages)/changelogs/page.tsx
'use client'

import React, { useState, useEffect } from 'react'
import { VersionCard } from '@/components/version-card'
import { MinecraftVersion } from '@/types'
import { apiClient } from '@/utils/api'

export default function ChangelogsPage() {
  const [versions, setVersions] = useState<MinecraftVersion[]>([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({ edition: '', releaseType: '' })

  useEffect(() => {
    const fetchVersions = async () => {
      try {
        const response = await apiClient.get('/versions', {
          params: { ...filters, limit: 50 },
        })
        setVersions(response.data.data)
      } catch (error) {
        console.error('Error fetching versions:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchVersions()
  }, [filters])

  return (
    <div className="min-h-screen bg-minecraft-black">
      {/* Header */}
      <div className="bg-minecraft-dark-gray border-b-4 border-minecraft-black py-8">
        <div className="container-minecraft">
          <h1 className="text-4xl font-display text-minecraft-green mb-2">CHANGELOGS</h1>
          <p className="text-minecraft-light-gray">Historique complet des versions Minecraft</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-minecraft-dark-gray border-b-4 border-minecraft-black py-6 sticky top-0 z-40">
        <div className="container-minecraft flex gap-4 flex-wrap">
          <select
            value={filters.edition}
            onChange={(e) => setFilters({ ...filters, edition: e.target.value })}
            className="minecraft-input px-3 py-2"
          >
            <option value="">Toutes les éditions</option>
            <option value="JAVA">Java Edition</option>
            <option value="BEDROCK">Bedrock Edition</option>
          </select>

          <select
            value={filters.releaseType}
            onChange={(e) => setFilters({ ...filters, releaseType: e.target.value })}
            className="minecraft-input px-3 py-2"
          >
            <option value="">Tous les types</option>
            <option value="RELEASE">Release</option>
            <option value="PRE_RELEASE">Pre-release</option>
            <option value="SNAPSHOT">Snapshot</option>
          </select>
        </div>
      </div>

      {/* Content */}
      <div className="container-minecraft py-12">
        {loading ? (
          <div className="text-center py-12">
            <p className="text-minecraft-light-gray animate-pulse">Chargement...</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {versions.map((version) => (
              <VersionCard key={version.id} version={version} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
