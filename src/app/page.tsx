// src/app/page.tsx
import React from 'react'
import Link from 'next/link'
import { MinecraftBlock } from '@/components/minecraft-block'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-minecraft-black">
      {/* Header/Navigation */}
      <header className="bg-minecraft-dark-gray border-b-4 border-minecraft-black sticky top-0 z-50">
        <nav className="container-minecraft flex justify-between items-center py-4">
          <Link href="/">
            <div className="flex items-center gap-2 cursor-pointer group">
              <MinecraftBlock color="#4CAF50" size={32} />
              <h1 className="text-xl font-display text-minecraft-green group-hover:text-minecraft-dark-green transition-colors">
                MINECRAFT HUB
              </h1>
            </div>
          </Link>

          <div className="flex items-center gap-6">
            <Link href="/changelogs" className="font-display text-sm text-minecraft-light-gray hover:text-minecraft-green transition-colors">
              CHANGELOGS
            </Link>
            <Link href="/records" className="font-display text-sm text-minecraft-light-gray hover:text-minecraft-green transition-colors">
              RECORDS
            </Link>
            <Link href="/tournaments" className="font-display text-sm text-minecraft-light-gray hover:text-minecraft-green transition-colors">
              ESPORTS
            </Link>
            <Link href="/wiki" className="font-display text-sm text-minecraft-light-gray hover:text-minecraft-green transition-colors">
              WIKI
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-minecraft-purple to-minecraft-black py-20 border-b-4 border-minecraft-black">
        <div className="container-minecraft text-center">
          <h1 className="text-5xl font-display text-minecraft-green mb-4 animate-pulse">
            BIENVENUE DANS LE MINECRAFT HUB
          </h1>
          <p className="text-minecraft-light-gray text-xl mb-8">
            La plateforme complète dédiée à l'univers Minecraft
          </p>

          <div className="flex justify-center gap-4 flex-wrap">
            <Link href="/changelogs">
              <button className="minecraft-button text-lg px-6 py-3">
                CHANGELOGS
              </button>
            </Link>
            <Link href="/records">
              <button className="minecraft-button-secondary text-lg px-6 py-3">
                RECORDS
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Sections */}
      <section className="container-minecraft py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {/* Latest Version */}
          <div className="minecraft-card p-6">
            <div className="flex items-center gap-3 mb-4">
              <MinecraftBlock color="#FFB347" size={24} />
              <h3 className="font-display text-lg">Dernière Version</h3>
            </div>
            <p className="text-minecraft-light-gray mb-4">
              Découvrez les mises à jour les plus récentes de Minecraft
            </p>
            <Link href="/changelogs" className="text-minecraft-green hover:underline font-display">
              Voir Plus →
            </Link>
          </div>

          {/* World Records */}
          <div className="minecraft-card p-6">
            <div className="flex items-center gap-3 mb-4">
              <MinecraftBlock color="#FFD700" size={24} />
              <h3 className="font-display text-lg">Records</h3>
            </div>
            <p className="text-minecraft-light-gray mb-4">
              Les speedruns les plus rapides du monde
            </p>
            <Link href="/records" className="text-minecraft-green hover:underline font-display">
              Voir Plus →
            </Link>
          </div>

          {/* Esports */}
          <div className="minecraft-card p-6">
            <div className="flex items-center gap-3 mb-4">
              <MinecraftBlock color="#7C3AED" size={24} />
              <h3 className="font-display text-lg">Esports</h3>
            </div>
            <p className="text-minecraft-light-gray mb-4">
              Suivez les tournois compétitifs Minecraft
            </p>
            <Link href="/tournaments" className="text-minecraft-green hover:underline font-display">
              Voir Plus →
            </Link>
          </div>

          {/* Wiki */}
          <div className="minecraft-card p-6">
            <div className="flex items-center gap-3 mb-4">
              <MinecraftBlock color="#4CAF50" size={24} />
              <h3 className="font-display text-lg">Wiki</h3>
            </div>
            <p className="text-minecraft-light-gray mb-4">
              Encyclopédie complète du contenu Minecraft
            </p>
            <Link href="/wiki" className="text-minecraft-green hover:underline font-display">
              Voir Plus →
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-minecraft-dark-gray border-t-4 border-minecraft-black py-8">
        <div className="container-minecraft">
          <p className="text-center text-minecraft-stone text-sm mb-4">
            © 2024 Minecraft Hub - Communauté Minecraft
          </p>
          <div className="flex justify-center gap-6">
            <Link href="/privacy" className="text-minecraft-stone text-sm hover:text-minecraft-green transition-colors">
              Confidentialité
            </Link>
            <Link href="/terms" className="text-minecraft-stone text-sm hover:text-minecraft-green transition-colors">
              Conditions
            </Link>
            <Link href="/contact" className="text-minecraft-stone text-sm hover:text-minecraft-green transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
