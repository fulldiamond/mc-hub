# Minecraft Hub - Documentation Complète

## 🎮 Vue d'ensemble

**Minecraft Hub** est une plateforme communautaire complète dédiée à Minecraft, centralisant :
- Changelogs et mises à jour officielles
- Records mondiaux et speedruns
- Actualités esports
- Wiki complet du contenu du jeu

## 🏗️ Architecture

### Stack Technologique

```
Frontend:
  - Next.js 15 (App Router)
  - React 19
  - TypeScript
  - TailwindCSS
  - Shadcn/UI components

Backend:
  - Node.js API routes (Next.js)
  - PostgreSQL
  - Prisma ORM
  - Cron jobs (node-cron)

External APIs:
  - Minecraft Launcher API
  - Speedrun.com API
  - Twitch Rivals
  - Minecraft Championship
  - Reddit API
```

### Structure des Dossiers

```
minecraft-hub/
├── src/
│   ├── app/                 # Next.js 15 app router
│   │   ├── api/            # API routes
│   │   ├── (pages)/        # Page groups
│   │   ├── layout.tsx      # Root layout
│   │   ├── page.tsx        # Home page
│   │   └── globals.css     # Global styles
│   ├── components/         # React components
│   │   ├── ui/            # UI components
│   │   └── *.tsx          # Feature components
│   ├── lib/               # Utilities & helpers
│   ├── services/          # External API integrations
│   ├── types/             # TypeScript types
│   ├── utils/             # Utility functions
│   ├── hooks/             # React hooks
│   └── styles/            # CSS modules
├── prisma/
│   └── schema.prisma      # Database schema
├── scripts/
│   ├── scrapers/          # Data collection scripts
│   ├── crons/             # Scheduled jobs
│   └── seeders/           # Database seeding
├── public/                # Static assets
├── .docker/
│   └── Dockerfile         # Container config
├── docker-compose.yml     # Multi-container setup
└── docs/                  # Documentation
```

## 🚀 Installation & Démarrage

### Prérequis

- Node.js 18+
- PostgreSQL 14+
- Docker & Docker Compose (optionnel)

### Installation Locale

1. **Cloner et installer les dépendances**
```bash
cd minecraft-hub
npm install
```

2. **Configurer les variables d'environnement**
```bash
cp .env.example .env.local
# Éditer .env.local avec vos paramètres
```

3. **Configurer la base de données**
```bash
# Créer la base de données
createdb minecraft_hub

# Migrer le schéma
npm run db:push

# Seeder les données de démonstration
npm run db:seed
```

4. **Lancer le serveur de développement**
```bash
npm run dev
```

L'application sera accessible à `http://localhost:3000`

### Déploiement avec Docker

```bash
# Construire et démarrer les conteneurs
docker-compose up -d

# Vérifier les logs
docker-compose logs -f app

# Arrêter les services
docker-compose down
```

## 📊 Schéma Base de Données

### Tables Principales

**Users**
- Authentification et profils utilisateurs
- Rôles (USER, MODERATOR, ADMIN)
- Favoris et commentaires

**MinecraftVersion**
- Historique complet des versions
- Types: JAVA, BEDROCK
- Statuts: SNAPSHOT, PRE_RELEASE, RELEASE, BETA

**Changelog**
- Détails des mises à jour
- Ajouts, suppressions, corrections
- Contenus HTML et Markdown

**Record**
- Speedruns et records mondiaux
- Catégories (ANY%, Glitchless, etc.)
- Joueurs et statistiques

**Tournament**
- Événements esports Minecraft
- Équipes et classements
- Résultats et commentaires

**WikiPage**
- Contenu wiki (Blocs, Items, Mobs, etc.)
- Catégories et relations
- Métadonnées (recettes, stats, etc.)

## 🔄 Automatisation des Données

### Tâches Planifiées (Cron)

```
Daily (00:00)     → Versions scrapers
Every 6 hours     → Records scrapers
Every 12 hours    → Esports events scrapers
```

### Services de Scraping

**minecraft-scraper.ts**
- Récupère versions du launcher Mojang
- Parse les changelogs officiels
- Détecte les nouvelles sorties

**speedrun-scraper.ts**
- Intègre l'API Speedrun.com
- Met à jour les records mondiaux
- Gère les catégories de speedrun

**esports-scraper.ts**
- MCC (Minecraft Championship)
- Twitch Rivals events
- Événements communautaires

### Lancer les scrapers manuellement

```bash
npm run scraper:versions
npm run scraper:records
npm run scraper:esports
npm run scraper:all
```

## 🔌 API REST

### Endpoints

**Versions**
```
GET /api/versions?page=1&limit=20&edition=JAVA&releaseType=RELEASE
GET /api/versions/:id
```

**Records**
```
GET /api/records?page=1&category=ANY_PERCENT
GET /api/records/:id
GET /api/records?playerId=:id
```

**Tournaments**
```
GET /api/tournaments?status=UPCOMING
GET /api/tournaments/:slug
```

**Wiki**
```
GET /api/wiki?category=Blocks
GET /api/wiki/:slug
```

**Search**
```
GET /api/search?q=query&type=VERSION,RECORD,WIKI
```

## 🎨 Design & Thème

### Couleurs Minecraft

```
Green      #4CAF50   (Principal)
Dark Green #3D8B40   (Hover)
Black      #0F0F0F   (Fond)
Dark Gray  #2D2D2D   (Cartes)
Purple     #7C3AED   (Nether/End)
Red        #C41E3A   (Danger)
Stone      #8C8C8C   (Texte secondaire)
Light Gray #BFBFBF   (Texte clair)
```

### Polices

- **Display**: Press Start 2P (titres)
- **Minecraft**: Minecraft Ten
- **Mono**: VT323 (code)

### Composants

- MinecraftBlock
- VersionCard
- RecordCard
- TournamentCard
- WikiCard

## 🔐 Sécurité

### Authentification

- JWT tokens
- Bcrypt password hashing
- Session management
- Admin panel protection

### Validation

- Zod schema validation
- Input sanitization
- CORS configuration
- Rate limiting

## 📈 Performance & SEO

### Optimisations

- Next.js Server Components
- Image optimization
- Lazy loading
- Static generation (SSG)
- Incremental Static Regeneration (ISR)

### SEO

- Meta tags dynamiques
- Open Graph
- Schema.org structured data
- Sitemap automatique
- Robots.txt

**Objectif**: Score Lighthouse > 95

## 👥 Rôles & Permissions

### USER
- Voir contenu public
- Favoris personnels
- Commentaires modérés

### MODERATOR
- Valider données scrapers
- Gérer commentaires
- Modération
- Statistiques

### ADMIN
- Accès panel admin complet
- Gestion utilisateurs
- Configuration système
- Logs et monitoring

## 📝 Logs & Monitoring

### CronLog
- Enregistre chaque exécution
- Temps d'exécution
- Nombre d'items traités
- Messages d'erreur

### AdminLog
- Actions administrateur
- Modifications utilisateurs
- Suppressions de contenu
- IP addresses

## 🛠️ Développement

### Scripts Disponibles

```bash
npm run dev              # Démarrage développement
npm run build           # Build production
npm run start           # Démarrage production
npm run lint            # Linting
npm run type-check      # Type checking
npm run format          # Prettier formatting

# Database
npm run db:push        # Push schema
npm run db:migrate     # Créer migration
npm run db:seed        # Seeder
npm run db:reset       # Reset complet

# Scrapers
npm run scraper:*      # Exécuter scraper
npm run cron:start     # Démarrer scheduler
```

## 📦 Déploiement Production

### Variables d'Environnement Requises

```
DATABASE_URL
NEXTAUTH_SECRET
NEXTAUTH_URL
MINECRAFT_API_URL
SPEEDRUN_COM_API
SMTP_HOST / SMTP_USER / SMTP_PASSWORD
```

### Recommandations

1. **Database**: PostgreSQL managé (Cloud SQL, RDS, etc.)
2. **Hosting**: Vercel, Railway, Render, ou Docker
3. **Cache**: Redis pour caching
4. **CDN**: Cloudflare ou CloudFront
5. **Monitoring**: Sentry, LogRocket
6. **Analytics**: Plausible, PostHog

## 🤝 Contribution

1. Fork le projet
2. Créer une branche (`git checkout -b feature/amazing-feature`)
3. Commit (`git commit -m 'Add amazing feature'`)
4. Push (`git push origin feature/amazing-feature`)
5. Ouvrir une Pull Request

## 📄 License

MIT License - Voir LICENSE.md

## 📞 Support

- Documentation: `/docs`
- Issues: GitHub Issues
- Email: support@minecrafthub.com
- Discord: (link)

---

**Dernière mise à jour**: 2024
**Version**: 1.0.0
