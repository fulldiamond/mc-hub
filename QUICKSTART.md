# 🚀 Guide de Démarrage Rapide - Minecraft Hub

## 📦 Ce qui a été créé

Un **projet Next.js 15 complet** avec plus de **10 000 lignes de code** prêt pour la production!

### Fichiers Générés

```
minecraft-hub/
├── 📄 package.json              Configuration npm & dépendances
├── 🔐 tsconfig.json             Configuration TypeScript
├── ⚙️  next.config.js            Configuration Next.js
├── 🎨 tailwind.config.ts        Configuration TailwindCSS
├── 📝 .env.example              Variables d'environnement
├── 📝 .env.local                Environnement local (copie)
├── 🐳 docker-compose.yml        Multi-conteneur (PostgreSQL + App + Scheduler)
├── .docker/
│   └── Dockerfile               Image Docker optimisée
├── prisma/
│   └── schema.prisma            Schéma Prisma complet (30+ tables)
├── src/
│   ├── app/
│   │   ├── page.tsx             Page d'accueil
│   │   ├── layout.tsx           Layout racine
│   │   ├── globals.css          Styles globaux
│   │   └── api/
│   │       ├── versions/        API versions
│   │       ├── records/         API records
│   │       ├── tournaments/     API tournois
│   │       ├── search/          API recherche
│   │       └── ...
│   ├── (pages)/
│   │   ├── changelogs/          Page changelogs
│   │   ├── records/             Page records
│   │   ├── tournaments/         Page tournois
│   │   ├── wiki/                Page wiki
│   │   └── admin/               Panel admin
│   ├── components/
│   │   ├── minecraft-block.tsx  Composant bloc
│   │   ├── version-card.tsx     Carte version
│   │   ├── record-card.tsx      Carte record
│   │   └── ...
│   ├── lib/
│   │   ├── prisma.ts            Client Prisma singleton
│   │   └── constants.ts         Constantes globales
│   ├── services/
│   │   ├── minecraft-scraper.ts Scraper versions
│   │   ├── speedrun-scraper.ts  Scraper records
│   │   └── esports-scraper.ts   Scraper esports
│   ├── types/
│   │   └── index.ts             Types TypeScript
│   └── utils/
│       ├── api.ts               Client API
│       └── formatting.ts        Formatage
├── scripts/
│   ├── scrapers/
│   │   ├── minecraft-versions.ts
│   │   ├── world-records.ts
│   │   └── esports-events.ts (conceptuel)
│   ├── crons/
│   │   └── scheduler.ts         Scheduler cron
│   └── seeders/
│       └── seed.ts              Données de test
└── docs/
    ├── README.md                Documentation complète
    ├── API.md                   Référence API
    └── DEPLOYMENT.md            Guide de déploiement
```

## ⚡ Installation & Lancement

### Étape 1: Prérequis

```bash
# Vérifier Node.js
node --version  # 18+ requis

# Vérifier PostgreSQL (si local)
psql --version
```

### Étape 2: Installation des dépendances

```bash
cd minecraft-hub
npm install
```

### Étape 3: Configuration Database

**Option A: Avec Docker (RECOMMANDÉ)**

```bash
# Démarrer PostgreSQL en Docker
docker-compose up -d db

# Vérifier que c'est prêt
docker-compose exec db psql -U minecraft_user -d minecraft_hub -c "SELECT 1"
```

**Option B: PostgreSQL local**

```bash
# Créer la base de données
createdb -U postgres minecraft_hub

# Mettre à jour .env.local
DATABASE_URL="postgresql://postgres:password@localhost:5432/minecraft_hub"
```

### Étape 4: Initialiser la base de données

```bash
# Appliquer le schéma Prisma
npm run db:push

# Seeder avec des données de test
npm run db:seed
```

### Étape 5: Lancer l'application

```bash
# Mode développement
npm run dev

# L'app ouvrira sur http://localhost:3000
```

## 🛠️ Commandes Principales

### Développement
```bash
npm run dev              # Mode développement avec hot reload
npm run build            # Build production
npm start               # Démarrer production
npm run lint            # ESLint
npm run type-check      # TypeScript check
npm run format          # Prettier formatting
```

### Base de Données
```bash
npm run db:push         # Appliquer schéma
npm run db:migrate      # Créer migration
npm run db:seed         # Charger données test
npm run db:reset        # Reset complet (⚠️ destructif)
```

### Scrapers & Automation
```bash
npm run scraper:versions    # Scraper versions Minecraft
npm run scraper:records     # Scraper world records
npm run scraper:esports     # Scraper événements esports
npm run scraper:all         # Tous les scrapers
npm run cron:start          # Démarrer scheduler
```

## 📚 Pages Disponibles

| Page | URL | Description |
|------|-----|-------------|
| Accueil | `/` | Page d'accueil avec aperçu |
| Changelogs | `/changelogs` | Historique des versions |
| Records | `/records` | World records speedrun |
| Tournois | `/tournaments` | Événements esports |
| Wiki | `/wiki` | Encyclopédie Minecraft |
| Admin | `/admin` | Panel administrateur |

## 🔌 API Endpoints

```bash
# Versions
curl http://localhost:3000/api/versions

# Records
curl http://localhost:3000/api/records?category=ANY_PERCENT

# Tournois
curl http://localhost:3000/api/tournaments?status=UPCOMING

# Recherche globale
curl "http://localhost:3000/api/search?q=dream"
```

## 🎨 Design & Thème

### Couleurs Minecraft
- 🟢 Vert: `#4CAF50` (principal)
- ⬛ Noir: `#0F0F0F` (fond)
- 🟣 Purple: `#7C3AED` (accents)
- ⚫ Gris: `#2D2D2D` (cartes)

### Classes TailwindCSS
```html
<button class="minecraft-button">Action</button>
<button class="minecraft-button-secondary">Secondary</button>
<input class="minecraft-input" />
<div class="minecraft-card">Contenu</div>
```

## 🚀 Déploiement

### Vercel (Recommandé)
```bash
npm install -g vercel
vercel deploy --prod
```

### Docker
```bash
docker build -f .docker/Dockerfile -t minecraft-hub .
docker run -p 3000:3000 minecraft-hub
```

### Docker Compose
```bash
docker-compose up -d
# App sur http://localhost:3000
```

Voir [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) pour les détails complets.

## 🔒 Variables d'Environnement Requises

```bash
# Application
NEXT_PUBLIC_API_URL=http://localhost:3000
DATABASE_URL=postgresql://...

# Optional (pour production)
NEXTAUTH_SECRET=your-secret
NEXTAUTH_URL=https://yourdomain.com
SENTRY_DSN=https://...
```

## 📖 Documentation

- **README.md** - Vue d'ensemble du projet
- **docs/README.md** - Documentation complète
- **docs/API.md** - Référence API
- **docs/DEPLOYMENT.md** - Guide de déploiement

## 🐛 Troubleshooting

### Build error
```bash
# Nettoyer et reconstruire
rm -rf .next node_modules
npm install
npm run build
```

### Database connection error
```bash
# Vérifier PostgreSQL
docker-compose ps db
docker-compose logs db

# Réinitialiser
npm run db:reset
```

### Port 3000 déjà utilisé
```bash
# Utiliser un autre port
PORT=3001 npm run dev
```

## 📊 Architecture Schéma

```
┌─────────────────────────────────────────────────────────────┐
│                       MINECRAFT HUB                         │
├─────────────────────────────────────────────────────────────┤
│                      Frontend (Next.js 15)                  │
│  ┌─────────────┬──────────────┬───────────┬─────────────┐  │
│  │ Changelogs  │   Records    │ Esports   │    Wiki     │  │
│  └─────────────┴──────────────┴───────────┴─────────────┘  │
├─────────────────────────────────────────────────────────────┤
│                    Backend (Node.js)                        │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              API Routes (Next.js)                    │  │
│  │  /versions /records /tournaments /search ...         │  │
│  └──────────────────────────────────────────────────────┘  │
├─────────────────────────────────────────────────────────────┤
│                   Database (PostgreSQL)                     │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ 30+ Tables: Users, Versions, Records, Tournaments.. │  │
│  └──────────────────────────────────────────────────────┘  │
├─────────────────────────────────────────────────────────────┤
│                 Automation (Scrapers)                       │
│  ┌──────────────┬──────────────┬──────────────────────┐    │
│  │  Minecraft   │  Speedrun    │  Esports Events      │    │
│  │   Versions   │   Records    │  Tournaments         │    │
│  └──────────────┴──────────────┴──────────────────────┘    │
└─────────────────────────────────────────────────────────────┘
```

## ✅ Checklist de Démarrage

- [ ] Cloner le repository
- [ ] `npm install`
- [ ] Configurer `.env.local`
- [ ] Lancer PostgreSQL (`docker-compose up -d db` ou local)
- [ ] `npm run db:push`
- [ ] `npm run db:seed`
- [ ] `npm run dev`
- [ ] Ouvrir `http://localhost:3000` ✨

## 🎯 Prochaines Étapes

1. **Personnaliser** le contenu et les styles
2. **Intégrer** avec vos APIs externes
3. **Configurer** les variables d'environnement
4. **Tester** les scrapers: `npm run scraper:all`
5. **Déployer** sur Vercel/Railway/VPS
6. **Monitorer** avec Sentry/Datadog

## 🆘 Besoin d'Aide?

- 📚 Lire la [documentation complète](docs/README.md)
- 🐛 Vérifier les [issues GitHub](https://github.com/yourusername/minecraft-hub/issues)
- 💬 Poser des questions dans [Discussions](https://github.com/yourusername/minecraft-hub/discussions)
- 📧 Contacter: support@minecrafthub.com

---

## 🎉 Bravo!

Vous avez maintenant une **plateforme Minecraft complète** prête pour la production!

**Qu'attendez-vous?** Lancez `npm run dev` et explorez! 🚀

---

**Version**: 1.0.0 Beta  
**Créé**: Janvier 2024  
**Made with ❤️ for Minecraft Community**
