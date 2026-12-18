import React, { useMemo, useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import ClientCard from "../components/ClientCard";
import Screen from "../components/Screen";
import { useCRM } from "../context/CRMContext";
import theme from "../theme";

const FILTERS = ["Tous", "Actif", "Prospect"];

export default function ClientsListScreen({ navigation }) {
  const { clients } = useCRM();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("Tous");

  const filteredClients = useMemo(() => {
    const query = search.trim().toLowerCase();
    return clients.filter((client) => {
      const matchesSearch =
        client.name.toLowerCase().includes(query) ||
        client.company.toLowerCase().includes(query);
      return matchesSearch && (filter === "Tous" || client.status === filter);
    });
  }, [clients, filter, search]);

  return (
    <Screen>
      <View style={styles.container}>
        <View style={styles.kpiRow}>
          <View style={[styles.kpiCard, styles.totalCard]}>
            <Text style={styles.kpiValue}>{clients.length}</Text>
            <Text style={styles.kpiLabel}>Total Clients</Text>
          </View>
          <View style={[styles.kpiCard, styles.activeCard]}>
            <Text style={styles.kpiValue}>
              {clients.filter((client) => client.status === "Actif").length}
            </Text>
            <Text style={styles.kpiLabel}>Clients Actifs</Text>
          </View>
        </View>
        <View style={styles.searchBox}>
          <Ionicons name="search" size={18} color={theme.colors.muted} />
          <TextInput
            onChangeText={setSearch}
            placeholder="Rechercher un client ou une société..."
            style={styles.searchInput}
            value={search}
          />
        </View>
        <View style={styles.filterRow}>
          {FILTERS.map((item) => (
            <TouchableOpacity
              key={item}
              onPress={() => setFilter(item)}
              style={[styles.filterChip, filter === item && styles.filterChipActive]}
            >
              <Text
                style={[styles.filterText, filter === item && styles.filterTextActive]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        <FlatList
          data={filteredClients}
          keyExtractor={(item) => item.id}
          contentContainerStyle={
            filteredClients.length === 0 ? styles.emptyList : styles.list
          }
          ListEmptyComponent={<Text style={styles.emptyText}>Aucun client trouvé.</Text>}
          renderItem={({ item }) => (
            <ClientCard
              client={item}
              onPress={() =>
                navigation.navigate("ClientDetail", { clientId: item.id })
              }
            />
          )}
        />
        <TouchableOpacity
          accessibilityRole="button"
          onPress={() => navigation.navigate("AddClient")}
          style={styles.fab}
        >
          <Ionicons name="add" size={28} color={theme.colors.surface} />
        </TouchableOpacity>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  kpiRow: { flexDirection: "row", gap: 12, marginBottom: 16 },
  kpiCard: { flex: 1, borderRadius: 16, padding: 16 },
  totalCard: { backgroundColor: theme.colors.primary },
  activeCard: { backgroundColor: theme.colors.text },
  kpiValue: { fontSize: 26, fontWeight: "700", color: theme.colors.surface },
  kpiLabel: { fontSize: 13, color: theme.colors.border, marginTop: 2 },
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.colors.surface,
    borderRadius: 12,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: theme.colors.border,
    marginBottom: 12,
  },
  searchInput: { flex: 1, paddingVertical: 10, paddingLeft: 8, fontSize: 15 },
  filterRow: { flexDirection: "row", gap: 8, marginBottom: 14 },
  filterChip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: theme.colors.border,
  },
  filterChipActive: { backgroundColor: theme.colors.primary },
  filterText: { fontSize: 13, fontWeight: "600", color: "#475569" },
  filterTextActive: { color: theme.colors.surface },
  list: { paddingBottom: 80 },
  emptyList: { flexGrow: 1, justifyContent: "center" },
  emptyText: { color: theme.colors.secondaryText, textAlign: "center" },
  fab: {
    position: "absolute",
    right: 20,
    bottom: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: theme.colors.primary,
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
  },
});
