import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import theme from "../theme";

export default function Card({ user, isFavorite, onPress, onToggleFavorite }) {
  return (
    <View style={styles.card}>
      <Pressable
        accessibilityRole="button"
        onPress={onPress}
        style={styles.info}
      >
        <Text style={styles.name}>{user.name}</Text>
        <Text style={styles.email}>{user.email}</Text>
        <Text style={styles.meta}>
          {user.phone} · {user.company.name}
        </Text>
      </Pressable>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={
          isFavorite ? "Retirer des favoris" : "Ajouter aux favoris"
        }
        onPress={onToggleFavorite}
        style={styles.favoriteButton}
      >
        <Text style={styles.favoriteIcon}>{isFavorite ? "★" : "☆"}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: theme.spacing.medium,
    marginTop: theme.spacing.medium,
    padding: 14,
    borderRadius: theme.radius.medium,
    backgroundColor: theme.colors.surface,
  },
  info: {
    flex: 1,
    paddingVertical: theme.spacing.small,
  },
  name: {
    color: theme.colors.text,
    fontSize: 16,
    fontWeight: "700",
  },
  email: {
    color: "#555555",
    fontSize: 14,
    marginTop: 2,
  },
  meta: {
    color: theme.colors.muted,
    fontSize: 12,
    marginTop: 4,
  },
  favoriteButton: {
    padding: theme.spacing.small,
  },
  favoriteIcon: {
    color: theme.colors.favorite,
    fontSize: 24,
  },
});
