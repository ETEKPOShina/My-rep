# ThesisDefend Admin Dashboard

Interface d'administration pour la gestion des soutenances de thèses, construite avec Next.js et Tamagui.

## 🚀 Installation

### Prérequis
- Node.js 18+ 
- npm ou yarn

### Étapes d'installation

1. **Installer les dépendances**
```bash
npm install
# ou
yarn install
```

2. **Lancer le serveur de développement**
```bash
npm run dev
# ou
yarn dev
```

3. **Ouvrir dans le navigateur**
```
http://localhost:3000
```

## 📁 Structure du projet

```
├── app/
│   ├── layout.tsx          # Layout principal avec TamaguiProvider
│   └── page.tsx            # Page d'accueil (dashboard)
├── components/
│   └── admin-dashboard.tsx # Composant principal du dashboard
├── tamagui.config.ts       # Configuration Tamagui
└── package.json
```

## 🎨 Fonctionnalités

### Dashboard principal
- **Statistiques en temps réel** : Étudiants actifs, enseignants, soutenances
- **Graphique des soutenances** : Visualisation mensuelle des soutenances à venir
- **Actions requises** : Alertes pour les actions importantes
- **Activité récente** : Journal des dernières actions système
- **Statut des thèses** : Vue d'ensemble circulaire du progrès

### Navigation
- Dashboard
- Gestion des soutenances
- Gestion des utilisateurs
- Rapports

### Interface utilisateur
- Design moderne et épuré
- Barre latérale de navigation
- Recherche globale
- Bouton d'action rapide "Nouvelle soutenance"
- Icônes Lucide pour une meilleure lisibilité

## 🛠️ Technologies utilisées

- **Next.js 14** : Framework React avec App Router
- **Tamagui** : Bibliothèque UI performante et stylée
- **TypeScript** : Pour un code type-safe
- **Lucide Icons** : Collection d'icônes modernes

## 🎨 Personnalisation

### Couleurs et thème

Les couleurs sont définies dans `tamagui.config.ts`. Vous pouvez personnaliser :

```typescript
themes: {
  light: {
    background: '#ffffff',
    blue9: '#0284c7',
    // ...
  }
}
```

### Composants

Le dashboard principal se trouve dans `components/admin-dashboard.tsx`. Vous pouvez :
- Modifier les statistiques affichées
- Personnaliser les graphiques
- Ajouter de nouvelles sections
- Modifier la navigation

## 📊 Données

Actuellement, le dashboard utilise des données mockées. Pour l'intégrer avec une vraie API :

1. Créer des hooks pour fetch les données
2. Remplacer les données statiques par des appels API
3. Gérer les états de chargement et d'erreur

Exemple :
```typescript
// hooks/useStats.ts
export function useStats() {
  const [stats, setStats] = useState(null)
  
  useEffect(() => {
    fetch('/api/stats')
      .then(res => res.json())
      .then(setStats)
  }, [])
  
  return stats
}
```

## 🔧 Configuration Next.js

Pour activer le support optimal de Tamagui avec Next.js, ajoutez dans `next.config.js` :

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['tamagui', '@tamagui/core', '@tamagui/lucide-icons']
}

module.exports = nextConfig
```

## 📱 Responsive Design

L'interface est optimisée pour desktop. Pour ajouter le support mobile :
- Utiliser les breakpoints Tamagui : `$sm`, `$md`, `$lg`
- Adapter la sidebar en drawer sur mobile
- Ajuster les grilles de stats

## 🚀 Build pour production

```bash
npm run build
npm start
```

## 📝 Licence

MIT
