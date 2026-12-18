import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Screen from "../components/Screen";
import { useApp } from "../context/AppContext";
import theme from "../theme";

export default function DetailsScreen({ route }) {
  const { users, favorites, toggleFavorite } = useApp();
  const user = users.find((item) => item.id === route.params?.userId);

  if (!user) {
    return (
      <Screen style={styles.centered}>
        <Text style={styles.muted}>Utilisateur introuvable.</Text>
      </Screen>
    );
  }

  const isFavorite = favorites.includes(user.id);

  return (
    <Screen style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.name}>{user.name}</Text>
        <Text style={styles.label}>E-mail</Text>
        <Text style={styles.value}>{user.email}</Text>
        <Text style={styles.label}>Téléphone</Text>
        <Text style={styles.value}>{user.phone}</Text>
        <Text style={styles.label}>Entreprise</Text>
        <Text style={styles.value}>{user.company.name}</Text>
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel={
            isFavorite ? "Retirer des favoris" : "Ajouter aux favoris"
          }
          onPress={() => toggleFavorite(user.id)}
          style={styles.button}
        >
          <Text style={styles.buttonText}>
            {isFavorite ? "★ Retirer des favoris" : "☆ Ajouter aux favoris"}
          </Text>
        </TouchableOpacity>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: theme.spacing.large,
  },
  centered: {
    alignItems: "center",
    justifyContent: "center",
  },
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.medium,
    padding: theme.spacing.large,
  },
  name: {
    color: theme.colors.text,
    fontSize: 22,
    fontWeight: "700",
    marginBottom: theme.spacing.large,
  },
  label: {
    color: theme.colors.muted,
    fontSize: 13,
    marginTop: theme.spacing.medium,
  },
  value: {
    color: theme.colors.text,
    fontSize: 16,
    marginTop: 2,
  },
  button: {
    alignItems: "center",
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radius.medium,
    marginTop: theme.spacing.large,
    padding: theme.spacing.medium,
  },
  buttonText: {
    color: theme.colors.surface,
    fontWeight: "600",
  },
  muted: {
    color: theme.colors.muted,
  },
});
