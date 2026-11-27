# Forme — apprendre la première forme normale

Application pédagogique en français construite avec React 18, TypeScript strict et Vite. Elle comprend un cours illustré, quatre cas pratiques interactifs dans le laboratoire et un quiz local de 50 questions réglable (1 à 50 questions, chronométré ou sans limite).

## Lancer le projet

```sh
npm install
npm run dev
```

Pour créer la version de production :

```sh
npm run build
npm run preview
```

## Organisation

```text
src/
├── components/   # Navigation, tableaux, scène spatiale, avatars, progression
├── data/         # Règles, propositions et questions typées
├── hooks/        # Préférence de thème
├── pages/        # Accueil, laboratoire et quiz
└── types/        # Types partagés
```

Navigation avec React Router, transitions avec Framer Motion, célébrations avec canvas-confetti et styles Tailwind CSS 4 avec une feuille de style responsive dédiée.

La banque de quiz est dans `src/data/quiz.ts` et les scénarios du laboratoire dans `src/data/labExamples.ts`.
