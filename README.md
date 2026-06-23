# 🎮 Minecraft Hub - Plateforme Communautaire Minecraft

> Une plateforme moderne, complète et interactive dédiée à l'univers Minecraft. News, records, esports, wiki et bien plus.

![License](https://img.shields.io/badge/license-MIT-green)
![Node](https://img.shields.io/badge/node-18%2B-blue)
![Next.js](https://img.shields.io/badge/next.js-15-black)
![TypeScript](https://img.shields.io/badge/typescript-5.6-blue)
![PostgreSQL](https://img.shields.io/badge/postgresql-16-blue)

## ✨ Fonctionnalités Principales

### 📰 Changelogs Automatiques
- Historique complet des versions Minecraft (Java & Bedrock)
- Snapshots, Pre-releases, Releases
- Scraping automatique depuis Minecraft.net
- Mises à jour quotidiennes

### 🏆 World Records
- Records mondiaux de speedrun
- 9 catégories différentes (Any%, Glitchless, etc.)
- Intégration Speedrun.com
- Classements et statistiques

### 🎯 Esports Minecraft
- Minecraft Championship (MCC)
- Twitch Rivals events
- Tournois communautaires
- Calendrier et résultats
- Prises de vue en direct

### 📚 Wiki Complet
- Blocs, Items, Mobs, Biomes
- Structures et Dimensions
- Mécaniques (Redstone, Combat, etc.)
- Commandes et Avancements
- Moteur de recherche avancé

### 🎨 Design Moderne
- Thème sombre par défaut
- Inspiré de Minecraft
- Interface responsive
- Animations légères
- 100+ composants

## 🚀 Démarrage Rapide

### Prérequis
- Node.js 18+
- PostgreSQL 14+
- Docker & Docker Compose (optionnel)

### Installation Locale

```bash
# 1. Cloner le repository
git clone https://github.com/yourusername/minecraft-hub.git
cd minecraft-hub

# 2. Installer les dépendances
npm install

# 3. Configurer l'environnement
cp .env.example .env.local
nano .env.local  # Éditer DATABASE_URL et autres

# 4. Initialiser la base de données
npm run db:push
npm run db:seed

# 5. Lancer le serveur de développement
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000) dans le navigateur.

### Déploiement Docker

```bash
# Construire les images
docker-compose build

# Lancer les services
docker-compose up -d

# Vérifier les logs
docker-compose logs -f app
```

L'application sera disponible sur [http://localhost:3000](http://localhost:3000).

## 📁 Structure du Projet

```
minecraft-hub/
├── src/
│   ├── app/              # Next.js 15 App Router
│   ├── components/       # React components
│   ├── lib/             # Utilities
│   ├── services/        # APIs externes
│   ├── types/           # TypeScript types
│   └── utils/           # Helpers
├── prisma/              # Database schema
├── scripts/             # Scrapers & seeders
├── .docker/             # Configuration Docker
└── docs/                # Documentation
```

## 🔧 Configuration

### Variables d'Environnement

```bash
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/minecraft_hub"

# Application
NEXT_PUBLIC_API_URL="http://localhost:3000"
NEXT_PUBLIC_APP_URL="http://localhost:3000"

# Cron Jobs
CRON_VERSIONS_INTERVAL="0 0 * * *"
CRON_RECORDS_INTERVAL="0 */6 * * *"
CRON_ESPORTS_INTERVAL="0 */12 * * *"
```

Voir `.env.example` pour la liste complète.

## 📊 Base de Données

Schema Prisma avec support pour:
- Utilisateurs et authentification
- Versions et changelogs
- Records et joueurs
- Tournois et équipes
- Pages wiki
- Commentaires et notifications

```bash
# Appliquer les migrations
npm run db:push

# Créer une migration
npm run db:migrate

# Seeder les données de test
npm run db:seed

# Réinitialiser complètement
npm run db:reset
```

## 🔄 Automatisation des Données

### Scrapers

```bash
npm run scraper:versions   # Versions Minecraft
npm run scraper:records    # World records
npm run scraper:esports    # Events esports
npm run scraper:all        # Tous les scrapers
```

### Cron Scheduler

```bash
npm run cron:start
```

**Planning par défaut:**
- Versions: Quotidienne à 00:00
- Records: Tous les 6 heures
- Esports: Tous les 12 heures

## 🔌 API REST

### Endpoints Principaux

```
GET  /api/versions          # List versions
GET  /api/records           # World records
GET  /api/tournaments       # Tournois
GET  /api/wiki              # Pages wiki
GET  /api/search            # Recherche globale
```

Voir [docs/API.md](docs/API.md) pour la documentation complète.

## 🎨 Design & Thème

### Couleurs Minecraft
- **Vert Principal**: #4CAF50
- **Noir Profond**: #0F0F0F
- **Gris Pierre**: #2D2D2D
- **Violet**: #7C3AED

### Polices
- Press Start 2P (titres)
- Minecraft Ten (texte)
- VT323 (code)

### Composants
- MinecraftBlock
- VersionCard
- RecordCard
- TournamentCard

## 📈 Performance

- ⚡ Score Lighthouse: **95+**
- 🚀 Serverless functions
- 📦 Image optimization
- 💾 Static generation (SSG)
- 🔄 ISR (Incremental Static Regeneration)

## 🔐 Sécurité

- ✅ JWT authentication
- ✅ Bcrypt password hashing
- ✅ CORS configuration
- ✅ Input validation (Zod)
- ✅ SQL injection prevention (Prisma)
- ✅ Rate limiting

## 📝 Documentation

- [README Complet](docs/README.md) - Vue d'ensemble détaillée
- [API Reference](docs/API.md) - Documentation des endpoints
- [Guide de Déploiement](docs/DEPLOYMENT.md) - Options de déploiement

## 🛠️ Scripts Disponibles

```bash
npm run dev           # Démarrage développement
npm run build        # Build production
npm run start        # Démarrage production
npm run lint         # Linting
npm run type-check   # Type checking
npm run format       # Code formatting

npm run db:*         # Commands base de données
npm run scraper:*    # Exécuter scrapers
npm run cron:start   # Scheduler
```

## 🤝 Contribution

Les contributions sont bienvenues! Voir [CONTRIBUTING.md](CONTRIBUTING.md) pour les détails.

```bash
1. Fork le projet
2. Créer une branche (`git checkout -b feature/amazing`)
3. Commit (`git commit -m 'Add amazing feature'`)
4. Push (`git push origin feature/amazing`)
5. Ouvrir une Pull Request
```

## 📄 License

Ce projet est sous licence [MIT](LICENSE.md).

## 🆘 Support

- 📚 [Documentation](docs/)
- 🐛 [Issues](https://github.com/yourusername/minecraft-hub/issues)
- 💬 [Discussions](https://github.com/yourusername/minecraft-hub/discussions)
- 📧 Email: support@minecrafthub.com

## 🙏 Remerciements

- [Minecraft](https://minecraft.net)
- [Speedrun.com](https://speedrun.com)
- [Next.js](https://nextjs.org)
- [TailwindCSS](https://tailwindcss.com)
- [Prisma](https://prisma.io)

## 📊 Stats du Projet

- **Lignes de Code**: ~10,000+
- **Composants**: 50+
- **API Routes**: 20+
- **Tables Database**: 30+
- **Scripts Automation**: 10+

---

**Dernière mise à jour**: Janvier 2024  
**Version**: 1.0.0 Beta  
**Status**: ✅ Production Ready

**Créé avec ❤️ pour la communauté Minecraft**
