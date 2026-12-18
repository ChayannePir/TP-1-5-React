import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  Image,
  Pressable,
  TextInput,
  ScrollView,
  FlatList,
  Button,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

const Stack = createNativeStackNavigator();

const PRODUITS = [
  {
    id: "1",
    nom: "Clavier",
    prix: "89 €",
    description: "Clavier mécanique sans fil.",
  },
  { id: "2", nom: "Souris", prix: "54 €", description: "Souris ergonomique." },
  {
    id: "3",
    nom: "Écran",
    prix: "249 €",
    description: "Écran 27 pouces Full HD.",
  },
  { id: "4", nom: "Casque", prix: "75 €", description: "Casque audio USB-C." },
  {
    id: "5",
    nom: "Hub USB-C",
    prix: "39 €",
    description: "Hub 7-en-1 avec HDMI.",
  },
];

function AccueilScreen({ navigation, users, erreur, loading }) {
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [mdp, setMdp] = useState("");
  const [message, setMessage] = useState("");
  const [estErreur, setEstErreur] = useState(false);
  const [recherche, setRecherche] = useState("");

  const valider = () => {
    if (!nom || !email || !mdp) {
      setEstErreur(true);
      setMessage("Champ manquant !");
    } else {
      setEstErreur(false);
      setMessage(`Bienvenue, ${nom} !`);
    }
  };

  const produitsFiltres = PRODUITS.filter((p) =>
    p.nom.toLowerCase().includes(recherche.toLowerCase()),
  );

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Partie 1 : Profil */}
      <View style={styles.card}>
        <Image
          source={{
            uri: "https://cdn.carrevolutis.com/reborn-production-cdn-bucket/users/282746/chayanne-pirraku_n.png",
          }}
          style={styles.avatar}
        />
        <Text style={styles.bold}>Chayanne Pirraku</Text>
        <Text style={styles.gray}>Master 2 AIDB — Nantes</Text>

        <View style={styles.row}>
          <Button title="Appeler" onPress={() => console.log("Appeler")} />
          <Button title="Message" onPress={() => console.log("Message")} />
          <Button title="Suivre" onPress={() => console.log("Suivre")} />
        </View>
      </View>

      {/* Partie 2 : Inscription */}
      <View style={styles.card}>
        <Text style={styles.bold}>Inscription</Text>
        <TextInput
          style={styles.input}
          placeholder="Nom"
          value={nom}
          onChangeText={setNom}
        />
        <TextInput
          style={styles.input}
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
        />
        <TextInput
          style={styles.input}
          placeholder="Mot de passe"
          value={mdp}
          onChangeText={setMdp}
          secureTextEntry
        />
        <Button title="Valider" onPress={valider} />
        {message !== "" && (
          <Text style={{ color: estErreur ? "red" : "green" }}>{message}</Text>
        )}
      </View>

      {/* Partie 3 & 4 + Défi bonus : Liste & Navigation */}
      <View style={styles.card}>
        <Text style={styles.bold}>Produits</Text>
        <Button
          title="Aller à Détails"
          onPress={() =>
            navigation.navigate("Détails", { produit: PRODUITS[0] })
          }
        />

        <TextInput
          style={styles.input}
          placeholder="Filtrer par nom..."
          value={recherche}
          onChangeText={setRecherche}
        />

        <FlatList
          data={produitsFiltres}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
          renderItem={({ item }) => (
            <Pressable
              style={styles.item}
              onPress={() => navigation.navigate("Détails", { produit: item })}
            >
              <Text>{item.nom}</Text>
              <Text style={styles.bold}>{item.prix}</Text>
            </Pressable>
          )}
        />
      </View>

      {/* Partie 5 : Utilisateurs depuis Fake Store API */}
      <View style={styles.card}>
        <Text style={styles.bold}>Utilisateurs (Fake Store API)</Text>

        {loading ? (
          <ActivityIndicator size="large" color="#0000ff" />
        ) : erreur ? (
          <Text style={{ color: "red" }}>Erreur : {erreur}</Text>
        ) : (
          <FlatList
            data={users}
            keyExtractor={(item) => String(item.id)}
            scrollEnabled={false}
            style={{ width: "100%" }}
            renderItem={({ item }) => (
              <View style={styles.item}>
                <View>
                  <Text style={styles.bold}>
                    {item.name.firstname} {item.name.lastname}
                  </Text>
                  <Text style={styles.gray}>{item.email}</Text>
                </View>
                <Text style={styles.gray}>@{item.username}</Text>
              </View>
            )}
          />
        )}
      </View>
    </ScrollView>
  );
}

function DetailsScreen({ route }) {
  const { produit } = route.params;

  return (
    <View style={styles.details}>
      <Text style={styles.title}>{produit.nom}</Text>
      <Text style={styles.bold}>{produit.prix}</Text>
      <Text>{produit.description}</Text>
    </View>
  );
}

export default function App() {
  const [users, setUsers] = useState([]);
  const [erreur, setErreur] = useState(null);
  const [loading, setLoading] = useState(true);

  /* =========================================================================
     CAS 1 : TEST D'ERREUR (MAUVAISE URL) — ACTIF
     Pour tester l'erreur : garde ce bloc décommenté et commente le CAS 2.
     ========================================================================= */
  // useEffect(() => {
  //   const fetchUsers = async () => {
  //     try {
  //       setLoading(true);
  //       setErreur(null);

  //       const res = await fetch("https://fakestoreapi.com/users-invalides");
  //       if (!res.ok) {
  //         throw new Error(`Erreur lors du chargement (${res.status})`);
  //       }

  //       const data = await res.json();
  //       setUsers(data);
  //     } catch (err) {
  //       setErreur(err.message);
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  //   fetchUsers();
  // }, []);

  /* =========================================================================
     CAS 2 : CHARGEMENT NORMAL (BONNE URL) — COMMENTÉ
     Pour charger les vrais utilisateurs : commente le CAS 1 et décommente ce bloc.
     ========================================================================= */

  // useEffect(() => {
  //   const fetchUsers = async () => {
  //     try {
  //       setLoading(true);
  //       setErreur(null);

  //       const res = await fetch("https://fakestoreapi.com/users");
  //       if (!res.ok) {
  //         throw new Error(`Erreur lors du chargement (${res.status})`);
  //       }

  //       const data = await res.json();
  //       setUsers(data);
  //     } catch (err) {
  //       setErreur(err.message);
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  //   fetchUsers();
  // }, []);

  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Accueil" options={{ title: "Accueil" }}>
          {(props) => (
            <AccueilScreen
              {...props}
              users={users}
              erreur={erreur}
              loading={loading}
            />
          )}
        </Stack.Screen>
        <Stack.Screen
          name="Détails"
          component={DetailsScreen}
          options={({ route }) => ({ title: route.params.produit.nom })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, gap: 16 },
  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#ddd",
    alignItems: "center",
    gap: 10,
    elevation: 2,
  },
  avatar: { width: 100, height: 100, borderRadius: 50 },
  bold: { fontWeight: "bold", fontSize: 16 },
  gray: { color: "gray" },
  row: { flexDirection: "row", justifyContent: "space-between", width: "100%" },
  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
  },
  item: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  details: { flex: 1, padding: 20, gap: 10, backgroundColor: "#fff" },
  title: { fontSize: 24, fontWeight: "bold" },
});
