import React from "react";
import { FlatList, StyleSheet, Text } from "react-native";
import Card from "../components/Card";
import Header from "../components/Header";
import Screen from "../components/Screen";
import { useApp } from "../context/AppContext";
import theme from "../theme";

export default function ProfileScreen({ navigation }) {
  const { users, favorites, toggleFavorite } = useApp();
  const favoriteUsers = users.filter((user) => favorites.includes(user.id));

  return (
    <Screen>
      <Header
        title="Profil"
        subtitle={`${favorites.length} utilisateur${favorites.length === 1 ? "" : "s"} en favori`}
      />
      <FlatList
        data={favoriteUsers}
        keyExtractor={(user) => user.id.toString()}
        contentContainerStyle={
          favoriteUsers.length === 0 ? styles.emptyList : undefined
        }
        ListEmptyComponent={
          <Text style={styles.empty}>
            Vos utilisateurs favoris apparaîtront ici.
          </Text>
        }
        renderItem={({ item }) => (
          <Card
            user={item}
            isFavorite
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
  emptyList: {
    flexGrow: 1,
    justifyContent: "center",
  },
  empty: {
    color: theme.colors.muted,
    textAlign: "center",
  },
});
