# Contribution Guidelines

## 🤝 Comment Contribuer

Merci d'être intéressé par Minecraft Hub! Voici comment contribuer.

## 📋 Code de Conduite

Soyez respectueux, inclusif et bienveillant envers tous.

## 🐛 Signaler un Bug

1. **Vérifier** qu'il n'existe pas déjà une issue
2. **Inclure** les détails:
   - Description claire du bug
   - Étapes pour reproduire
   - Comportement attendu vs réel
   - Logs d'erreur
   - Environnement (OS, Node version, etc.)

## ✨ Proposer une Fonctionnalité

1. **Discuter** dans Discussions avant de commencer
2. **Créer** une issue avec le label `enhancement`
3. **Inclure** la motivation et cas d'usage

## 🔄 Pull Request Process

1. **Fork** le repository
2. **Créer une branche** depuis `main`:
   ```bash
   git checkout -b feature/amazing-feature
   ```

3. **Faire les changements**
   - Follow coding style
   - Add tests si applicable
   - Update documentation

4. **Commit** avec messages clairs:
   ```bash
   git commit -m "feat: add amazing feature"
   git commit -m "fix: resolve issue #123"
   git commit -m "docs: update README"
   ```

5. **Push** vers votre fork:
   ```bash
   git push origin feature/amazing-feature
   ```

6. **Créer une Pull Request**
   - Title descriptif
   - Description détaillée
   - Référencer les issues liées
   - Screenshots si UI change

## 📝 Style de Code

### TypeScript/JavaScript
```typescript
// ✅ Bon
const getUserById = (id: string): Promise<User> => {
  return db.query({ id })
}

// ❌ Éviter
const getuserid = (id) => db.query({id})
```

### React Components
```typescript
// ✅ Bon
interface ComponentProps {
  title: string
  onClick?: () => void
}

export const MyComponent: React.FC<ComponentProps> = ({ title, onClick }) => {
  return <button onClick={onClick}>{title}</button>
}

// ❌ Éviter
const MyComponent = ({ title, onClick }) => ...
```

### CSS/TailwindCSS
```html
<!-- ✅ Bon -->
<button class="px-4 py-2 bg-minecraft-green text-minecraft-black border-4 border-minecraft-black">
  Click me
</button>

<!-- ❌ Éviter -->
<button class="p-2 bg-green border">Click</button>
```

## 🧪 Tests

Si possible, ajouter des tests:
```typescript
describe('fetchVersions', () => {
  it('should return versions list', async () => {
    const versions = await fetchVersions()
    expect(versions).toBeDefined()
    expect(Array.isArray(versions)).toBe(true)
  })
})
```

## 📚 Documentation

- Update README si pertinent
- Add JSDoc comments for functions
- Document new environment variables
- Include examples dans les APIs

```typescript
/**
 * Fetch all Minecraft versions
 * @param edition - 'JAVA' or 'BEDROCK'
 * @returns Array of versions
 * @example
 * const versions = await fetchVersions('JAVA')
 */
export async function fetchVersions(edition: Edition): Promise<Version[]> {
  // implementation
}
```

## 🎯 Areas to Contribute

### 🔨 High Priority
- [ ] Wiki page creation system
- [ ] Admin panel features
- [ ] Performance optimizations
- [ ] Bug fixes

### 📝 Medium Priority
- [ ] Additional scraper sources
- [ ] More UI components
- [ ] Documentation
- [ ] Tests

### 💡 Nice to Have
- [ ] Internationalization (i18n)
- [ ] PWA features
- [ ] Analytics
- [ ] Social features

## 📦 Setup Development Environment

```bash
# Install dependencies
npm install

# Setup database
npm run db:push
npm run db:seed

# Start development
npm run dev

# Check code quality
npm run lint
npm run type-check
npm run format
```

## 🚀 Deploy & Testing

Before submitting PR:

```bash
# Build successfully
npm run build

# No type errors
npm run type-check

# Linting passes
npm run lint

# Code formatted
npm run format
```

## 📞 Questions?

- 📧 Email: dev@minecrafthub.com
- 💬 Discussions: GitHub Discussions
- 🔗 Discord: [Join our server]

## ✅ Review Process

- Code review by maintainers
- Automated tests must pass
- Documentation must be updated
- No breaking changes without discussion

## 🎉 Thanks!

Thank you for contributing to Minecraft Hub! Your help makes the project better for everyone.

---

**Happy coding! 🚀**
