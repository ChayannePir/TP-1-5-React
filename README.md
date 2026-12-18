git status# Formation React Native Dawan

Ce dépôt rassemble les travaux pratiques réalisés pendant la formation React
Native.

## Tous les TP dans une seule application

Le dossier [`Home/`](./Home/) contient une application Expo qui sert de menu
central pour consulter les TP 1 à 5 dans un seul projet. Lancez cette
application pour choisir un TP depuis l’écran d’accueil, puis utilisez le
bouton **‹ Menu** pour revenir à la liste.

Les variantes `AppTp2` et `AppTp2bis` sont également accessibles depuis le
menu du TP2. Les projets d’origine sont conservés dans `Home/projects/` et les
écrans intégrés à Home se trouvent aussi dans `Home/src/`.

## Prérequis et dépendances

Il faut installer [Node.js LTS](https://nodejs.org/) et npm. Les dépendances de
l’application sont déclarées dans [`Home/package.json`](./Home/package.json) et
sont installées avec `npm install` :

- **Application** : Expo, React, React Native, React Navigation,
  `@expo/vector-icons`, Expo Camera, Expo Battery, Expo File System, Expo Font,
  Expo Status Bar, AsyncStorage, Axios, React Native Safe Area Context et React
  Native Screens.
- **Développement** : TypeScript et les types React (`@types/react`).

## Lancer l’application Home

Depuis la racine du dépôt, ouvrez le dossier `Home`, installez les dépendances
et démarrez Expo :

```powershell
cd Home
npm install
npm start
```

Vous pouvez ensuite ouvrir l’application avec Expo Go ou utiliser les options
affichées par Expo dans le terminal. Consultez [`Home/README.md`](./Home/README.md)
pour les instructions de compilation et de distribution.

## Dossiers des travaux pratiques

Le dépôt contient également les dossiers des exercices et projets réalisés au
fil de la formation, notamment `jour2/`, `rappelsreact/`, `tp-jour3/`, `tp4/`
et `tp5/`. Certains TP existent donc à la fois sous leur dossier de travail
d’origine et dans l’application regroupée `Home/`.
