import React from "react";
import { View, Text, StyleSheet, Pressable, Image } from "react-native";

function App() {
  const handleContact = () => {
    console.log("Contact déclenché pour : Chayanne PIRRAKU");
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Image
          source={{
            uri: "https://cdn.carrevolutis.com/reborn-production-cdn-bucket/users/282746/chayanne-pirraku_n.png",
          }}
          style={styles.avatar}
        />

        <Text style={styles.title}>Bienvenue Master 2 AIDB</Text>
        <Text style={styles.school}>Ecole Nantes</Text>
        <View style={styles.infoBox}>
          <Text style={styles.subtitle}>Nom : PIRRAKU</Text>
          <Text style={styles.subtitle}>Prénom : Chayanne</Text>
          <Text style={styles.subtitle}>Formation : Master 2 AIDB</Text>
          <Text style={styles.subtitle}>Email : chayanne.pir@gmail.com</Text>
        </View>

        <Pressable style={styles.button} onPress={handleContact}>
          <Text style={styles.buttonText}>Contacter</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#f3f4f6",
  },
  card: {
    width: "100%",
    maxWidth: 360,
    backgroundColor: "#ffffff",
    borderWidth: 2,
    borderColor: "#111827",
    borderRadius: 16,
    padding: 20,
    alignItems: "center",
    gap: 10,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    borderWidth: 2,
    borderColor: "#111827",
    marginBottom: 6,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#ead279",
    textAlign: "center",
  },
  school: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#111827",
    textAlign: "center",
  },
  infoBox: {
    width: "100%",
    marginTop: 8,
    gap: 6,
  },
  subtitle: {
    fontSize: 16,
    color: "#1f2937",
  },
  button: {
    marginTop: 14,
    paddingVertical: 10,
    paddingHorizontal: 28,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: "#111827",
    backgroundColor: "#ffffff",
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "bold",
    fontStyle: "italic",
    color: "#111827",
  },
});

export default App;
