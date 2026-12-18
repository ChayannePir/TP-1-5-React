import React, { useState } from "react";
import {
  ActivityIndicator,
  Button,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
} from "react-native";
import Card from "../components/Card";
import Header from "../components/Header";
import Screen from "../components/Screen";
import { useApp } from "../context/AppContext";
import theme from "../theme";

export default function HomeScreen({ navigation }) {
  const [showFavorites, setShowFavorites] = useState(false);
  const { users, favorites, toggleFavorite, loading, refreshing, error, fetchUsers } =
    useApp();

  const visibleUsers = showFavorites
    ? users.filter((user) => favorites.includes(user.id))
    : users;

  if (loading && users.length === 0) {
    return (
      <Screen style={styles.centered}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text style={styles.message}>Chargement de l’annuaire...</Text>
      </Screen>
    );
  }

  if (error && users.length === 0) {
    return (
      <Screen style={styles.centered}>
        <Text style={styles.error}>{error}</Text>
        <Button title="Réessayer" onPress={() => fetchUsers()} />
      </Screen>
    );
  }

  return (
    <Screen>
      <Header
        title="Annuaire"
        subtitle={`Favoris : ${favorites.length}`}
        rightContent={
          <TouchableOpacity
            accessibilityRole="button"
            onPress={() => setShowFavorites((current) => !current)}
            style={styles.filterButton}
          >
            <Text style={styles.filterText}>
              {showFavorites ? "Tous" : "Favoris"}
            </Text>
          </TouchableOpacity>
        }
      />
      {error ? <Text style={styles.bannerError}>{error}</Text> : null}
      <FlatList
        data={visibleUsers}
        keyExtractor={(user) => user.id.toString()}
        refreshing={refreshing}
        onRefresh={() => fetchUsers(true)}
        contentContainerStyle={
          visibleUsers.length === 0 ? styles.emptyList : undefined
        }
        ListEmptyComponent={
          <Text style={styles.message}>
            {showFavorites
              ? "Aucun utilisateur en favori."
              : "Aucun utilisateur trouvé."}
          </Text>
        }
        renderItem={({ item }) => (
          <Card
            user={item}
            isFavorite={favorites.includes(item.id)}
            onPress={() =>
              navigation.navigate("Details", { userId: item.id })
            }
            onToggleFavorite={() => toggleFavorite(item.id)}
          />
        )}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  centered: {
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  message: {
    color: theme.colors.muted,
    marginTop: theme.spacing.medium,
    textAlign: "center",
  },
  error: {
    color: theme.colors.error,
    marginBottom: theme.spacing.medium,
    textAlign: "center",
  },
  bannerError: {
    backgroundColor: theme.colors.errorBackground,
    color: theme.colors.error,
    padding: theme.spacing.small,
    textAlign: "center",
  },
  filterButton: {
    backgroundColor: theme.colors.primary,
    borderRadius: 6,
    paddingHorizontal: theme.spacing.medium,
    paddingVertical: 6,
  },
  filterText: {
    color: theme.colors.surface,
    fontWeight: "600",
  },
  emptyList: {
    flexGrow: 1,
    justifyContent: "center",
  },
});
