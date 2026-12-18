/*
Partie 1 : Mon premier ecran (15 min)
1. Supprime le contenu de l'ecran et affiche un titre « Bonjour, je m'appelle ... » avec ton
prenom.
2. Ajoute un second texte (ta filiere ou ta ville).
3. Avec StyleSheet.create , mets le titre en taille 28, en gras, avec une couleur de ton
choix.
4. Modifie le texte, enregistre, et observe le telephone se mettre a jour tout seul.

Partie 2 : Un compteur avec useState (20 min)
1. Cree un etat valeur initialise a 0.
2. Affiche la valeur, puis ajoute trois boutons : +1, -1 et Reset.
3. Empeche la valeur de descendre en dessous de 0.

Partie 3 : Composant et props (20 min)
1. Cree un composant Compteur qui recoit les props titre et pas .
2. Chaque compteur gere sa propre valeur et s'incremente de pas . 
3. Dans App , affiche trois compteurs : « Pommes » (pas 1), « Oranges » (pas 5) et «
Bananes » (pas 10).

Partie 4 : Effets avec useEffect(20 min)
1. Dans App , affiche le temps ecoule depuis l'ouverture de l'app, en secondes.
2. Utilise setInterval dans un useEffect , et nettoie-le quand le composant est
demonte.
3. Dans Compteur , affiche « Bravo ! » quand la valeur atteint 10 ou plus.

Defi bonus (10 min)
Ajoute un bouton ou un texte « Total » qui affiche la somme des trois compteurs.
Indice : ou doit vivre le state pour que App puisse le lire ?

*/
import { useEffect, useState } from "react";
import { Button, ScrollView, StyleSheet, Text, View } from "react-native";

// Partie 3 & 4.3
function Compteur({ titre, pas, valeur, onIncrement, onDecrement, onReset }) {
  return (
    <View style={styles.carteCompteur}>
      <Text style={styles.nomCompteur}>
        {titre} (pas +{pas})
      </Text>

      <Text style={styles.valeur}>{valeur}</Text>

      {/* Partie 4.3 : Message affiche des que valeur >= 10 */}
      {valeur >= 10 && <Text style={styles.bravo}>Bravo !</Text>}

      <View style={styles.boutons}>
        <Button title={`+${pas}`} onPress={onIncrement} />
        <Button
          title={`-${pas}`}
          onPress={onDecrement}
          disabled={valeur === 0}
        />
        <Button title="Reset" onPress={onReset} />
      </View>
    </View>
  );
}

export default function App() {
  // Partie 4.1 & 4.2 : Temps ecoule en secondes avec useEffect + nettoyage
  const [secondes, setSecondes] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setSecondes((prev) => prev + 1);
    }, 1000);

    // Nettoyage au demontage du composant
    return () => clearInterval(intervalId);
  }, []);

  // Defi bonus (et Partie 3) : etat centralise dans App pour calculer le Total
  const [compteurs, setCompteurs] = useState({
    pommes: 0,
    oranges: 0,
    bananes: 0,
  });

  const modifierCompteur = (cle, delta) => {
    setCompteurs((prev) => {
      const nouvelleValeur = prev[cle] + delta;
      return {
        ...prev,
        [cle]: nouvelleValeur > 0 ? nouvelleValeur : 0,
      };
    });
  };

  const resetCompteur = (cle) => {
    setCompteurs((prev) => ({
      ...prev,
      [cle]: 0,
    }));
  };

  const total = compteurs.pommes + compteurs.oranges + compteurs.bananes;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Partie 1 */}
      <Text style={styles.titre}>Bonjour, je m'appelle Chayanne</Text>
      <Text style={styles.sousTitre}>Développement react native — Nantes</Text>

      {/* Partie 4.1 : Chronometre */}
      <Text style={styles.chrono}>Temps écoulé : {secondes} s</Text>

      {/* Defi bonus : Somme des trois compteurs */}
      <Text style={styles.total}>Total : {total}</Text>

      {/* Partie 3.3 : Les 3 compteurs */}
      <Compteur
        titre="Pommes"
        pas={1}
        valeur={compteurs.pommes}
        onIncrement={() => modifierCompteur("pommes", 1)}
        onDecrement={() => modifierCompteur("pommes", -1)}
        onReset={() => resetCompteur("pommes")}
      />

      <Compteur
        titre="Oranges"
        pas={5}
        valeur={compteurs.oranges}
        onIncrement={() => modifierCompteur("oranges", 5)}
        onDecrement={() => modifierCompteur("oranges", -5)}
        onReset={() => resetCompteur("oranges")}
      />

      <Compteur
        titre="Bananes"
        pas={10}
        valeur={compteurs.bananes}
        onIncrement={() => modifierCompteur("bananes", 10)}
        onDecrement={() => modifierCompteur("bananes", -10)}
        onReset={() => resetCompteur("bananes")}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#ffffff",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    paddingTop: 50,
    gap: 12,
  },
  titre: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1e40af",
    textAlign: "center",
  },
  sousTitre: {
    fontSize: 18,
    color: "#4b5563",
    textAlign: "center",
  },
  chrono: {
    fontSize: 16,
    color: "#0f766e",
    fontWeight: "600",
    marginTop: 4,
  },
  total: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#111827",
    backgroundColor: "#eff6ff",
    paddingVertical: 8,
    paddingHorizontal: 18,
    borderRadius: 8,
    marginBottom: 4,
  },
  carteCompteur: {
    width: "100%",
    backgroundColor: "#f9fafb",
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
  },
  nomCompteur: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1f2937",
  },
  valeur: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#111827",
    marginVertical: 6,
  },
  bravo: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#15803d",
    marginBottom: 8,
  },
  boutons: {
    flexDirection: "row",
    gap: 10,
  },
});

/*Questions de controle
Quelle difference y a-t-il entre une prop et un state ?
Une prop est une donnee transmise d'un composant parent vers un composant enfant, en lecture seule dans l'enfant.
Un state est une donnee interne et mutable geree par un composant lui-meme ; lorsqu'il change via sa fonction setter, React re-rend le composant.

Que se passe-t-il si on oublie le tableau de dependances de useEffect ?
L'effet s'execute apres chaque rendu du composant (au montage puis a chaque mise a jour de state ou de props), 
et sa fonction de nettoyage (si presente) est appelee avant chaque re-execution. Dans le cas d'un setInterval sans precaution, 
cela peut creer plusieurs intervalles ou relancer l'effet inutilement.

Pourquoi utilise-t-on View et Text au lieu de div et p ?
React Native ne s'execute pas dans un navigateur web avec le DOM HTML (<div>, <p>). 
Il traduit les composants natifs en vues natives iOS et Android (UIView / android.view.ViewGroup pour View, 
et composants texte natifs pour Text). 
De plus, en React Native, tout texte affiche doit obligatoirement etre place dans un composant <Text>. 

*/
