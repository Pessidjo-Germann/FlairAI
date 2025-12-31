# FlairAI - Générateur de Flyers et Éditeur Photo IA

FlairAI est une application web puissante qui permet de créer des flyers professionnels et de retoucher des photos grâce à l'intelligence artificielle de Google Gemini (Nano Banana & Nano Banana Pro).

## Fonctionnalités

### 🎨 Générateur de Flyers IA
- Génération de flyers professionnels avec Gemini AI
- 6 styles disponibles (Modern, Minimal, Vibrant, Professional, Creative, Elegant)
- 5 formats d'aspect ratio (1:1, 3:4, 4:3, 9:16, 16:9)
- Upload d'images de contenu et de référence de style
- Personnalisation complète avec textes et détails d'événements

### 📸 Éditeur Photo IA
- Amélioration automatique d'images avec IA
- Suppression d'arrière-plan
- Suppression d'objets indésirables
- 7 filtres artistiques
- Ajustements manuels (luminosité, contraste, saturation, flou)

### 🎨 Interface Utilisateur
- Mode sombre complet
- Design responsive (mobile, tablette, desktop)
- Gradient purple/pink moderne
- Animations et transitions fluides

## Installation

1. **Cloner le repository**
```bash
git clone https://github.com/Pessidjo-Germann/FlairAI.git
cd FlairAI
```

2. **Installer les dépendances**
```bash
npm install
```

3. **Configurer l'API Gemini**

Créez un fichier `.env.local` à la racine du projet:
```bash
cp .env.local.example .env.local
```

Obtenez votre clé API Gemini:
- Visitez [Google AI Studio](https://aistudio.google.com/app/apikey)
- Créez une nouvelle clé API
- Copiez la clé dans `.env.local`:

```env
GEMINI_API_KEY=votre_clé_api_ici
```

4. **Lancer le serveur de développement**
```bash
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur.

## Structure du Projet

```
FlairAI/
├── app/
│   ├── api/
│   │   ├── generate-flyer/    # API route pour génération de flyers
│   │   └── enhance-photo/     # API route pour retouche photo
│   ├── components/
│   │   └── theme-toggle.tsx   # Composant toggle mode sombre
│   ├── create-flyer/          # Page de création de flyers
│   ├── photo-editor/          # Page d'édition de photos
│   ├── layout.tsx             # Layout principal
│   └── page.tsx               # Landing page
├── public/                    # Assets statiques
├── .env.local.example         # Template pour variables d'environnement
├── package.json
└── README.md
```

## Technologies Utilisées

- **Framework**: Next.js 16.1.1
- **UI**: React 19 + TailwindCSS 4
- **IA**: Google Generative AI (Gemini)
  - Imagen 3.0 Generate (Nano Banana Pro) pour la génération d'images
  - Imagen 3.0 Capability pour l'édition d'images
- **TypeScript**: Pour la sécurité des types
- **Mode Sombre**: Gestion avec localStorage

## Modèles Gemini Utilisés

### Génération de Flyers
- **Modèle**: `imagen-3.0-generate-001` (Nano Banana Pro)
- Génère des designs de flyers complets basés sur des prompts textuels
- Supporte différents styles et formats

### Retouche Photo
- **Modèle**: `imagen-3.0-capability-001` (Imagen 3)
- Amélioration d'images
- Suppression d'arrière-plan
- Suppression d'objets

## API Routes

### POST `/api/generate-flyer`
Génère un flyer avec Gemini AI.

**Body:**
```json
{
  "title": "Summer Music Festival",
  "keywords": "music, festival, summer",
  "eventDetails": "Date: July 15, 2025\nLocation: Central Park",
  "style": "vibrant",
  "aspectRatio": "9:16"
}
```

**Response:**
```json
{
  "success": true,
  "imageUrl": "base64_or_url",
  "prompt": "Generated prompt..."
}
```

### POST `/api/enhance-photo`
Retouche une photo avec Gemini AI.

**Body:**
```json
{
  "image": "data:image/jpeg;base64,...",
  "action": "enhance" | "remove-bg" | "remove-object"
}
```

**Response:**
```json
{
  "success": true,
  "processedImage": "base64_or_url",
  "action": "enhance"
}
```

## Développement

### Scripts disponibles

```bash
# Développement
npm run dev

# Build production
npm run build

# Démarrer en production
npm start

# Linter
npm run lint
```

### Variables d'environnement

| Variable | Description | Requis |
|----------|-------------|--------|
| `GEMINI_API_KEY` | Clé API Google Gemini | ✅ Oui |

## Déploiement

### Vercel (Recommandé)

1. Pushez votre code sur GitHub
2. Importez le projet sur [Vercel](https://vercel.com)
3. Ajoutez la variable d'environnement `GEMINI_API_KEY`
4. Déployez!

### Autres plateformes

L'application peut être déployée sur n'importe quelle plateforme supportant Next.js:
- Netlify
- AWS Amplify
- Google Cloud Run
- Heroku

## Limitations

- **Taille d'images**: Maximum 10MB par upload
- **Formats supportés**: PNG, JPG, JPEG, WEBP
- **Rate limiting**: Dépend de votre quota API Gemini

## Contribution

Les contributions sont les bienvenues! N'hésitez pas à:
1. Fork le projet
2. Créer une branche (`git checkout -b feature/AmazingFeature`)
3. Commit vos changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## Support

Pour toute question ou problème:
- Ouvrez une [issue](https://github.com/Pessidjo-Germann/FlairAI/issues)
- Contactez: [votre-email@example.com]

## Roadmap

- [ ] Support de plus de formats d'export
- [ ] Galerie de templates de flyers
- [ ] Historique des créations
- [ ] Partage sur réseaux sociaux
- [ ] Support multi-langues
- [ ] Mode collaboratif

---

**Propulsé par Google Gemini AI** 🚀

Made with ❤️ by [Pessidjo-Germann](https://github.com/Pessidjo-Germann)
