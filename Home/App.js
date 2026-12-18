import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import RappelsScreen from "./src/screens/RappelsScreen";
import Tp5Screen from "./src/screens/Tp5Screen";
import Tp2App from "./projects/tp2/App";
import Tp2AppDetail from "./projects/tp2/AppTp2";
import Tp2AppDetailBis from "./projects/tp2/AppTp2bis";
import Tp3App from "./projects/tp3/App";
import Tp4App from "./projects/tp4/App";

const projets = [
  {
    id: "tp1",
    numero: "01",
    nom: "TP Jour 1 : Ma première app React Native",
    tag: "TP 1",
    description: "Composants, formulaires, état et interactions React.",
    couleur: "#f97316",
  },
  {
    id: "tp2",
    numero: "02",
    nom: "TP Jour 2 : Composants natifs, Flexbox et navigation",
    tag: "TP 2",
    description: "Compteurs, props, useState et useEffect.",
    couleur: "#2563eb",
  },
  {
    id: "tp2-app",
    numero: "02A",
    nom: "TP2 - AppTp2",
    tag: "TP 2 · APP",
    description: "Inscription, recherche de produits et navigation vers les détails.",
    couleur: "#1d4ed8",
  },
  {
    id: "tp2-app-bis",
    numero: "02B",
    nom: "TP2 - AppTp2bis",
    tag: "TP 2 · APP BIS",
    description: "Le même parcours avec l’exercice de chargement des utilisateurs.",
    couleur: "#4338ca",
  },
  {
    id: "tp3",
    numero: "03",
    nom: "TP Jour 3 : API, Context, AsyncStorage et TypeScript",
    tag: "TP 3",
    description: "Navigation, recherche, profil et détails.",
    couleur: "#7c3aed",
  },
  {
    id: "tp4",
    numero: "04",
    nom: "TP 4 — Caméra, stockage et batterie (React Native / Expo)",
    tag: "TP 4",
    description: "Caméra, batterie, stockage et permissions.",
    couleur: "#0891b2",
  },
  {
    id: "tp5",
    numero: "05",
    nom: "TP 5 - Cours guidé – Compiler et distribuer une application Expo",
    tag: "TP 5",
    description: "Préparer la compilation et la publication mobile.",
    couleur: "#059669",
  },
];

const ecrans = {
  tp1: RappelsScreen,
  tp2: Tp2App,
  "tp2-app": Tp2AppDetail,
  "tp2-app-bis": Tp2AppDetailBis,
  tp3: Tp3App,
  tp4: Tp4App,
  tp5: Tp5Screen,
};

function Menu({ onChoisir }) {
  return (
    <ScrollView contentContainerStyle={styles.menu}>
      <View style={styles.intro}>
        <Text style={styles.surtitre}>FORMATION REACT NATIVE</Text>
        <Text style={styles.titre}>
          "All 'TP' in one", comme disent les americains
        </Text>
        <Text style={styles.introTexte}>
          Choisir un projet pour l’ouvrir. Utilisez le bouton Retour pour
          revenir à cette page.
        </Text>
      </View>

      {projets.map((projet) => (
        <Pressable
          key={projet.id}
          accessibilityRole="button"
          onPress={() => onChoisir(projet.id)}
          style={({ pressed }) => [styles.carte, pressed && styles.cartePresse]}
        >
          <View style={[styles.numero, { backgroundColor: projet.couleur }]}>
            <Text style={styles.numeroTexte}>{projet.numero}</Text>
          </View>
          <View style={styles.carteContenu}>
            <Text style={[styles.tag, { color: projet.couleur }]}>
              {projet.tag}
            </Text>
            <Text style={styles.nomProjet}>{projet.nom}</Text>
            <Text style={styles.description}>{projet.description}</Text>
          </View>
          <Text style={styles.fleche}>›</Text>
        </Pressable>
      ))}
      <Text style={styles.pied}>Application de formation - Expo</Text>
    </ScrollView>
  );
}

function Application() {
  const [projetActif, setProjetActif] = useState(null);
  const projet = projets.find((item) => item.id === projetActif);
  const EcranActif = projetActif ? ecrans[projetActif] : null;

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.page} edges={["top", "bottom"]}>
        <StatusBar style="dark" />
        <View style={styles.entete}>
          <View>
            <Text style={styles.enteteSurTitre}>HOME</Text>
            <Text style={styles.enteteTitre}>
              {projet ? projet.nom : "Mes projets"}
            </Text>
          </View>
          {projet && (
            <Pressable
              accessibilityRole="button"
              onPress={() => setProjetActif(null)}
              style={styles.boutonRetour}
            >
              <Text style={styles.boutonRetourTexte}>‹ Menu</Text>
            </Pressable>
          )}
        </View>
        <View style={styles.contenu}>
          {EcranActif ? <EcranActif /> : <Menu onChoisir={setProjetActif} />}
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

export default function App() {
  return <Application />;
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: "#f4f6fb",
  },
  entete: {
    minHeight: 76,
    paddingHorizontal: 22,
    paddingVertical: 12,
    backgroundColor: "#ffffff",
    borderBottomWidth: 1,
    borderBottomColor: "#e8ebf2",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  enteteSurTitre: {
    color: "#64748b",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.8,
  },
  enteteTitre: {
    marginTop: 3,
    color: "#172033",
    fontSize: 20,
    fontWeight: "800",
  },
  boutonRetour: {
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 20,
    backgroundColor: "#eef2ff",
  },
  boutonRetourTexte: {
    color: "#3730a3",
    fontWeight: "700",
  },
  contenu: {
    flex: 1,
  },
  menu: {
    padding: 20,
    paddingBottom: 32,
    gap: 12,
  },
  intro: {
    paddingTop: 14,
    paddingBottom: 12,
  },
  surtitre: {
    color: "#4f46e5",
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1.5,
  },
  titre: {
    marginTop: 9,
    color: "#172033",
    fontSize: 30,
    fontWeight: "800",
    lineHeight: 36,
  },
  introTexte: {
    marginTop: 8,
    color: "#64748b",
    fontSize: 15,
    lineHeight: 22,
  },
  carte: {
    minHeight: 104,
    padding: 15,
    borderRadius: 18,
    backgroundColor: "#ffffff",
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    shadowColor: "#172033",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  cartePresse: {
    opacity: 0.75,
    transform: [{ scale: 0.99 }],
  },
  numero: {
    width: 46,
    height: 46,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  numeroTexte: {
    color: "#ffffff",
    fontSize: 15,
    fontWeight: "800",
  },
  carteContenu: {
    flex: 1,
  },
  tag: {
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1,
  },
  nomProjet: {
    marginTop: 3,
    color: "#172033",
    fontSize: 17,
    fontWeight: "800",
  },
  description: {
    marginTop: 3,
    color: "#64748b",
    fontSize: 12,
    lineHeight: 17,
  },
  fleche: {
    color: "#94a3b8",
    fontSize: 28,
    fontWeight: "300",
  },
  pied: {
    paddingTop: 10,
    color: "#94a3b8",
    fontSize: 12,
    textAlign: "center",
  },
});
