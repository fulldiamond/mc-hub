# Guide de Déploiement Production

## 🚀 Options de Déploiement

### Option 1: Vercel (Recommandé pour Next.js)

#### Avantages
- Déploiement automatique
- Serverless functions
- Edge functions
- CDN global
- Gratuit pour les petits projets

#### Étapes

1. **Pousser le code sur GitHub**
```bash
git add .
git commit -m "Initial commit"
git push origin main
```

2. **Connecter à Vercel**
- Aller sur https://vercel.com
- Cliquer "New Project"
- Importer le repository GitHub
- Configurer les variables d'environnement

3. **Configurer la base de données**
- Utiliser Vercel Postgres ou external PostgreSQL
- Ajouter `DATABASE_URL` dans les variables d'environnement
- Valider les migrations : `vercel env pull`

4. **Déployer**
```bash
vercel deploy --prod
```

### Option 2: Docker + Railway/Render

#### Avec Railway.app

1. **Connecter le repository**
- Push code sur GitHub
- Créer compte Railway
- Connecter repository

2. **Configurer les services**
- PostgreSQL: Service Railway
- Node app: Build depuis Dockerfile
- Scheduler: Service supplémentaire

3. **Variables d'environnement**
```
DATABASE_URL=postgresql://...
NEXT_PUBLIC_API_URL=https://yourdomain.com
NODE_ENV=production
```

4. **Déployer**
```bash
# Le déploiement se fait automatiquement
git push origin main
```

### Option 3: Docker + VPS (AWS EC2, DigitalOcean, Linode)

#### Installation Docker

```bash
# Ubuntu/Debian
curl -fsSL https://get.docker.com -o get-docker.sh
sh get-docker.sh

# Ajouter l'utilisateur au groupe docker
usermod -aG docker $USER
```

#### Préparer le serveur

```bash
# Clone repository
git clone <your-repo> /opt/minecraft-hub
cd /opt/minecraft-hub

# Copier et configurer .env
cp .env.example .env
nano .env  # Éditer les variables

# Construire et lancer
docker-compose up -d

# Vérifier
docker-compose logs -f app
```

#### Configuration Nginx Reverse Proxy

```nginx
server {
    listen 80;
    server_name minecrafthub.com www.minecrafthub.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

#### SSL/TLS avec Let's Encrypt

```bash
# Installer Certbot
apt-get install certbot python3-certbot-nginx

# Obtenir certificat
certbot certonly --standalone -d minecrafthub.com -d www.minecrafthub.com

# Renouvellement automatique
certbot renew --quiet --no-eff-email --allow-dup-domains
```

### Option 4: Kubernetes (Scalabilité haute)

```yaml
# deployment.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: minecraft-hub
spec:
  replicas: 3
  selector:
    matchLabels:
      app: minecraft-hub
  template:
    metadata:
      labels:
        app: minecraft-hub
    spec:
      containers:
      - name: app
        image: minecraft-hub:latest
        ports:
        - containerPort: 3000
        env:
        - name: DATABASE_URL
          valueFrom:
            secretKeyRef:
              name: app-secrets
              key: database-url
        resources:
          requests:
            memory: "512Mi"
            cpu: "500m"
          limits:
            memory: "1Gi"
            cpu: "1000m"
---
apiVersion: v1
kind: Service
metadata:
  name: minecraft-hub-service
spec:
  selector:
    app: minecraft-hub
  ports:
  - protocol: TCP
    port: 80
    targetPort: 3000
  type: LoadBalancer
```

```bash
# Déployer
kubectl apply -f deployment.yaml
kubectl apply -f service.yaml
```

## 📋 Checklist Pré-Déploiement

### Code & Build
- [ ] Tous les tests passent
- [ ] Aucun warning TypeScript
- [ ] Build production successful: `npm run build`
- [ ] Variables d'environnement configurées
- [ ] Secrets managés avec des variables d'env

### Database
- [ ] PostgreSQL configuré
- [ ] Migrations appliquées
- [ ] Backups automatiques configurés
- [ ] Monitoring du storage

### Sécurité
- [ ] HTTPS/SSL configuré
- [ ] CORS correctement configuré
- [ ] Rate limiting activé
- [ ] Injection SQL: Prisma utilisé partout
- [ ] XSS: React sanitization
- [ ] CSRF tokens configurés
- [ ] Headers de sécurité (Helmet)

### Performance
- [ ] Score Lighthouse > 95
- [ ] CDN configuré
- [ ] Compression activée
- [ ] Cache headers configurés
- [ ] Images optimisées

### Monitoring & Logs
- [ ] Sentry configuré (error tracking)
- [ ] Logs centralisés (Datadog, CloudWatch)
- [ ] Alertes configurées
- [ ] Uptime monitoring

### Backup & Disaster Recovery
- [ ] Backups database quotidiens
- [ ] Backup code (git)
- [ ] Plan de récupération documenté
- [ ] Test restore périodiquement

## 🔧 Post-Déploiement

### Vérifications

```bash
# Vérifier la santé
curl https://minecrafthub.com/health

# Vérifier l'API
curl https://minecrafthub.com/api/versions

# Vérifier les logs
docker-compose logs app
```

### Maintenance

```bash
# Backup quotidien
0 2 * * * pg_dump minecraft_hub | gzip > /backups/db_$(date +\%Y\%m\%d).sql.gz

# Logs rotation
daily
size 100M
rotate 30
compress
delaycompress
```

### Mise à jour

```bash
# Tirer les changements
git pull origin main

# Reconstruire
docker-compose build

# Redéployer
docker-compose up -d
```

## 📊 Monitoring & Alertes

### Métriques à surveiller

- Uptime de l'application
- Latence API
- Erreurs 4xx/5xx
- Usage CPU/Memory
- Connexions database
- Erreurs de scraping

### Outils recommandés

- **Monitoring**: Datadog, New Relic, Prometheus
- **Error Tracking**: Sentry, Rollbar
- **Logs**: ELK Stack, Datadog, CloudWatch
- **Uptime**: Pingdom, Healthchecks.io
- **CDN Analytics**: Cloudflare

## 💾 Backup & Recovery

### Stratégie de Backup

```
- Database: Quotidien
- Code: Git (toujours disponible)
- Assets: Mensuel
- Rétention: 30 jours
```

### Restore Database

```bash
# Arrêter l'app
docker-compose stop app

# Restore
psql -U minecraft_user minecraft_hub < backup.sql

# Redémarrer
docker-compose start app
```

## 🚨 Troubleshooting

### Application not starting
```bash
# Vérifier les logs
docker-compose logs app

# Vérifier la database
docker-compose exec db psql -U minecraft_user -d minecraft_hub

# Vérifier les migrations
npm run db:push
```

### High memory usage
```bash
# Limiter les ressources dans docker-compose
services:
  app:
    resources:
      limits:
        memory: 1G
        cpus: '1'
```

### Slow API response
```bash
# Vérifier la database
EXPLAIN ANALYZE SELECT ...;

# Ajouter des indexes
CREATE INDEX idx_records_player_id ON records(playerId);
```

---

**Support**: devops@minecrafthub.com
