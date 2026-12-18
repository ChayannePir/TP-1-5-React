# Home - Mes TP

Application Expo qui rassemble les TP de la formation dans un menu unique.
Les projets d’origine sont dans `projects/` ; le TP1, initialement une
application React pour le web, est adapté en écran mobile dans
`src/screens/RappelsScreen.js`.

## 1. Démarrer et vérifier le projet

Node.js LTS est recommandé. Installez les dépendances puis lancez Expo Go :

```powershell
npm install
npm start
```

Avant une compilation, vérifiez l’application et ses dépendances :

```powershell
npx expo-doctor
```

## 2. Préparer EAS

La compilation assemble le JavaScript et le code natif en un fichier
installable. EAS Build réalise cette compilation sur les serveurs Expo et gère
la signature. Un compte Expo gratuit suffit pour compiler.

```powershell
npx eas-cli@latest login
npx eas-cli@latest build:configure
```

Les identifiants actuels se trouvent dans `app.json` :

- Android : `fr.dawan.homemestp`
- iOS : `fr.dawan.homemestp`

Remplacez-les par vos propres identifiants avant publication. Ils doivent être
uniques et ne peuvent pas être changés après la première publication. La
version publique est `version` ; pensez aussi à augmenter `versionCode`
(Android) et `buildNumber` (iOS) à chaque envoi.

## 3. Générer et installer un APK de test

Le profil `preview` de `eas.json` produit un APK installable directement. À la
première compilation, acceptez la création de la clé de signature par EAS.

```powershell
npx eas-cli@latest build --platform android --profile preview
```

Une fois la compilation terminée, ouvrez le lien EAS sur un appareil Android
pour installer l’APK. Testez notamment la caméra et ses permissions dans le
TP4. EAS conserve la clé de signature : ne la perdez pas et ne la commitez pas.

## 4. Générer l’AAB pour Google Play

Le profil `production` produit un AAB Android (format attendu par Google Play)
par défaut :

```powershell
npx eas-cli@latest build --platform android --profile production
```

L’AAB n’est pas destiné à être installé directement sur le téléphone. Pour un
premier envoi, téléchargez-le et déposez-le dans la Google Play Console ; les
envois suivants peuvent utiliser EAS Submit :

```powershell
npx eas-cli@latest submit --platform android --latest
```

## 5. iOS

EAS peut compiler pour iOS depuis Windows, sur des Mac distants. Le profil
`ios-simulator` génère un build pour simulateur :

```powershell
npx eas-cli@latest build --platform ios --profile ios-simulator
```

L’exécution du simulateur nécessite toutefois macOS et Xcode. Installer un
build sur un iPhone ou publier sur TestFlight / l’App Store demande un compte
Apple Developer payant. Pour soumettre un build iOS configuré :

```powershell
npx eas-cli@latest submit --platform ios
```

Depuis le 28 avril 2026, Apple demande Xcode 26 et le SDK iOS 26 minimum pour
les soumissions.

## 6. Préparer la fiche du store

Il faut un compte développeur (Google Play : 25 USD une fois ; Apple : 99 USD
par an), une fiche avec icône, captures d’écran, descriptions et politique de
confidentialité. Déclarez les données collectées et justifiez les permissions.
Google Play exige l’API 36 pour les nouvelles applications depuis le
31 août 2026. Certains comptes développeur personnels récents doivent aussi
effectuer un test fermé de 12 testeurs pendant 14 jours consécutifs.

Les frais, délais et règles des stores peuvent évoluer ; vérifiez les exigences
affichées dans les consoles avant l’envoi. Ne commitez aucun mot de passe,
jeton ou clé privée.
