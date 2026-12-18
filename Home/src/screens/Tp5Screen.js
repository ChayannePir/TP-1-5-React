import { ScrollView, StyleSheet, Text, View } from "react-native";

const etapes = [
  {
    titre: "1. Préparer EAS",
    commande: "npx eas-cli@latest login",
    description: "Connectez-vous avec votre compte Expo.",
  },
  {
    titre: "2. Créer la configuration",
    commande: "npx eas-cli@latest build:configure",
    description: "Liez ce projet à votre compte Expo lorsque demandé.",
  },
  {
    titre: "3. Générer l’application Android",
    commande: "npx eas-cli@latest build --platform android --profile production",
    description: "EAS compile le fichier de production destiné au Play Store.",
  },
  {
    titre: "4. Envoyer sur le Play Store",
    commande: "npx eas-cli@latest submit --platform android --latest",
    description:
      "Configurez Google Play et fournissez les identifiants de publication demandés.",
  },
];

export default function Tp5Screen() {
  return (
    <ScrollView contentContainerStyle={styles.page}>
      <Text style={styles.surtitre}>TP 5 · PUBLICATION</Text>
      <Text style={styles.titre}>Préparer le déploiement</Text>
      <Text style={styles.intro}>
        Cette application Home est le projet Expo à compiler. Le profil de
        production est défini dans eas.json.
      </Text>

      {etapes.map((etape) => (
        <View key={etape.titre} style={styles.carte}>
          <Text style={styles.titreEtape}>{etape.titre}</Text>
          <Text selectable style={styles.commande}>
            {etape.commande}
          </Text>
          <Text style={styles.description}>{etape.description}</Text>
        </View>
      ))}

      <View style={styles.note}>
        <Text style={styles.noteTitre}>À savoir</Text>
        <Text style={styles.description}>
          La publication demande un compte développeur Google Play, une fiche
          de store et les clés de signature. Ne mettez jamais de mot de passe
          ni de clé privée dans Git.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: {
    padding: 20,
    paddingBottom: 32,
    gap: 14,
  },
  surtitre: {
    color: "#059669",
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1.5,
  },
  titre: {
    marginTop: -7,
    color: "#172033",
    fontSize: 27,
    fontWeight: "800",
  },
  intro: {
    marginTop: -7,
    color: "#64748b",
    fontSize: 14,
    lineHeight: 21,
  },
  carte: {
    padding: 16,
    borderRadius: 15,
    backgroundColor: "#ffffff",
    gap: 9,
  },
  titreEtape: {
    color: "#172033",
    fontSize: 16,
    fontWeight: "800",
  },
  commande: {
    padding: 11,
    overflow: "hidden",
    borderRadius: 9,
    backgroundColor: "#172033",
    color: "#e2e8f0",
    fontSize: 12,
    fontFamily: "monospace",
  },
  description: {
    color: "#64748b",
    fontSize: 13,
    lineHeight: 19,
  },
  note: {
    padding: 16,
    borderRadius: 15,
    backgroundColor: "#ecfdf5",
    gap: 8,
  },
  noteTitre: {
    color: "#047857",
    fontSize: 15,
    fontWeight: "800",
  },
});
