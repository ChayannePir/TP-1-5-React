import React, { useMemo, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import Card from "../components/Card";
import Header from "../components/Header";
import Screen from "../components/Screen";
import { useApp } from "../context/AppContext";
import theme from "../theme";

export default function SearchScreen({ navigation }) {
  const [query, setQuery] = useState("");
  const { users, favorites, toggleFavorite, loading } = useApp();
  const results = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) {
      return [];
    }

    return users.filter((user) =>
      [user.name, user.email, user.phone, user.company.name]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery),
    );
  }, [query, users]);

  return (
    <Screen>
      <Header title="Recherche" subtitle="Par nom, e-mail ou entreprise" />
      <View style={styles.searchContainer}>
        <TextInput
          accessibilityLabel="Rechercher un utilisateur"
          autoCapitalize="none"
          onChangeText={setQuery}
          placeholder="Rechercher un utilisateur..."
          returnKeyType="search"
          style={styles.input}
          value={query}
        />
      </View>
      {loading ? (
        <ActivityIndicator
          color={theme.colors.primary}
          size="large"
          style={styles.loader}
        />
      ) : (
        <FlatList
          data={results}
          keyExtractor={(user) => user.id.toString()}
          keyboardShouldPersistTaps="handled"
          ListEmptyComponent={
            <Text style={styles.empty}>
              {query.trim()
                ? "Aucun utilisateur trouvé."
                : "Saisissez un nom ou une entreprise."}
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
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  searchContainer: {
    paddingHorizontal: theme.spacing.large,
    paddingTop: theme.spacing.large,
  },
  input: {
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.medium,
    borderWidth: 1,
    color: theme.colors.text,
    fontSize: 16,
    paddingHorizontal: theme.spacing.large,
    paddingVertical: theme.spacing.medium,
  },
  loader: {
    marginTop: theme.spacing.large,
  },
  empty: {
    color: theme.colors.muted,
    marginTop: 40,
    textAlign: "center",
  },
});
