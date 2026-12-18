import { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

const formations = ["ReactJs", "Angular", "SpringBoot", "Vanilla JS"];
const produits = [
  { nom: "USB", prix: "9 €", marque: "Dell" },
  { nom: "Clavier", prix: "30 €", marque: "Razer" },
  { nom: "Caméra", prix: "30 €", marque: "Logitech" },
];

function Carte({ titre, children }) {
  return (
    <View style={styles.carte}>
      <Text style={styles.titreCarte}>{titre}</Text>
      {children}
    </View>
  );
}

export default function RappelsScreen() {
  const [compteur, setCompteur] = useState(0);
  const [motDePasseVisible, setMotDePasseVisible] = useState(false);
  const [couleur, setCouleur] = useState("#ef4444");

  return (
    <ScrollView contentContainerStyle={styles.page}>
      <Text style={styles.titre}>Rappels React</Text>
      <Text style={styles.sousTitre}>
        Exemples React adaptés à l’application mobile.
      </Text>

      <Carte titre="Recherche">
        <TextInput
          placeholder="Saisir votre recherche"
          style={styles.champ}
        />
      </Carte>

      <Carte titre="Utilisateur">
        <Text style={styles.texteFort}>PIRRAKU</Text>
        <Text style={styles.texte}>Âge : 25 ans</Text>
        <Text style={styles.texte}>Formation : React Native</Text>
        <Text style={styles.texte}>Statut : Étudiant chez Dawan</Text>
      </Carte>

      <Carte titre="Liste des formations">
        {formations.map((formation) => (
          <Text key={formation} style={styles.ligne}>
            • {formation}
          </Text>
        ))}
      </Carte>

      <Carte titre="Compteur avec useState">
        <Text style={styles.valeur}>{compteur}</Text>
        <View style={styles.actions}>
          <Bouton
            label="Incrémenter"
            onPress={() => setCompteur((valeur) => valeur + 1)}
          />
          <Bouton label="Réinitialiser" onPress={() => setCompteur(0)} />
        </View>
      </Carte>

      <Carte titre="Gestion du mot de passe">
        <TextInput
          placeholder="Votre mot de passe"
          secureTextEntry={!motDePasseVisible}
          style={styles.champ}
        />
        <Bouton
          label={motDePasseVisible ? "Masquer" : "Afficher"}
          onPress={() => setMotDePasseVisible((visible) => !visible)}
        />
      </Carte>

      <Carte titre="Changer la couleur">
        <View style={[styles.apercuCouleur, { backgroundColor: couleur }]} />
        <Bouton
          label="Changer la couleur"
          onPress={() =>
            setCouleur((actuelle) =>
              actuelle === "#ef4444" ? "#2563eb" : "#ef4444",
            )
          }
        />
      </Carte>

      <Carte titre="Liste des produits">
        {produits.map((produit) => (
          <View key={produit.nom} style={styles.produit}>
            <Text style={styles.texteFort}>{produit.nom}</Text>
            <Text style={styles.texte}>
              {produit.prix} · {produit.marque}
            </Text>
          </View>
        ))}
      </Carte>

      <Carte titre="Connexion administrateur">
        <TextInput placeholder="Adresse e-mail" keyboardType="email-address" style={styles.champ} />
        <TextInput placeholder="Mot de passe" secureTextEntry style={styles.champ} />
      </Carte>
    </ScrollView>
  );
}

function Bouton({ label, onPress }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.bouton, pressed && styles.boutonPresse]}
    >
      <Text style={styles.boutonTexte}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  page: {
    padding: 18,
    paddingBottom: 32,
    gap: 12,
  },
  titre: {
    color: "#172033",
    fontSize: 27,
    fontWeight: "800",
  },
  sousTitre: {
    marginTop: -7,
    marginBottom: 5,
    color: "#64748b",
    fontSize: 14,
  },
  carte: {
    padding: 16,
    borderRadius: 16,
    backgroundColor: "#ffffff",
    gap: 9,
  },
  titreCarte: {
    color: "#172033",
    fontSize: 17,
    fontWeight: "800",
  },
  texte: {
    color: "#475569",
    fontSize: 14,
  },
  texteFort: {
    color: "#172033",
    fontSize: 15,
    fontWeight: "700",
  },
  ligne: {
    color: "#475569",
    fontSize: 14,
    paddingVertical: 2,
  },
  champ: {
    minHeight: 44,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: "#dbe2ea",
    borderRadius: 10,
    color: "#172033",
  },
  valeur: {
    color: "#4f46e5",
    fontSize: 32,
    fontWeight: "800",
  },
  actions: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  bouton: {
    alignSelf: "flex-start",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: "#4f46e5",
  },
  boutonPresse: {
    opacity: 0.75,
  },
  boutonTexte: {
    color: "#ffffff",
    fontSize: 13,
    fontWeight: "700",
  },
  apercuCouleur: {
    width: "100%",
    height: 54,
    borderRadius: 10,
  },
  produit: {
    paddingVertical: 7,
    borderBottomWidth: 1,
    borderBottomColor: "#eef2f6",
  },
});
