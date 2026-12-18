import React from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useCRM } from "../context/CRMContext";
import theme from "../theme";

export default function ClientDetailScreen({ route, navigation }) {
  const { clients, deleteClient } = useCRM();
  const client = clients.find((item) => item.id === route.params?.clientId);

  if (!client) {
    return (
      <View style={styles.notFound}>
        <Text style={styles.muted}>Client introuvable.</Text>
      </View>
    );
  }

  const confirmDelete = () => {
    Alert.alert(
      "Supprimer le client",
      `Voulez-vous vraiment supprimer ${client.name} ?`,
      [
        { text: "Annuler", style: "cancel" },
        {
          text: "Supprimer",
          style: "destructive",
          onPress: () => {
            deleteClient(client.id);
            navigation.goBack();
          },
        },
      ],
    );
  };

  return (
    <ScrollView style={styles.scrollView} contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{client.name.charAt(0)}</Text>
        </View>
        <Text style={styles.name}>{client.name}</Text>
        <Text style={styles.company}>{client.company}</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Coordonnées</Text>
        <Text style={styles.row}>📧 {client.email}</Text>
        <Text style={styles.row}>📞 {client.phone}</Text>
        <Text style={styles.row}>💰 Chiffre d’affaires : {client.revenue}</Text>
        <Text style={styles.row}>🏷️ Statut : {client.status}</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Notes de suivi</Text>
        <Text style={styles.notes}>{client.notes || "Aucune note enregistrée."}</Text>
      </View>
      <TouchableOpacity onPress={confirmDelete} style={styles.deleteButton}>
        <Text style={styles.deleteButtonText}>Supprimer ce client</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: { flex: 1, backgroundColor: theme.colors.background },
  container: { padding: 16, paddingBottom: 32 },
  header: { alignItems: "center", marginVertical: 16 },
  avatar: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: theme.colors.primary,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  avatarText: { fontSize: 30, fontWeight: "700", color: theme.colors.surface },
  name: { fontSize: 22, fontWeight: "700", color: theme.colors.text },
  company: { fontSize: 15, color: theme.colors.secondaryText, marginTop: 2 },
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: theme.colors.secondaryText,
    marginBottom: 8,
  },
  row: { fontSize: 15, color: "#1E293B", marginBottom: 6 },
  notes: { fontSize: 14, color: "#334155", lineHeight: 20 },
  deleteButton: {
    backgroundColor: theme.colors.dangerBackground,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 8,
  },
  deleteButtonText: { color: theme.colors.danger, fontWeight: "700", fontSize: 15 },
  notFound: {
    flex: 1,
    backgroundColor: theme.colors.background,
    justifyContent: "center",
    alignItems: "center",
  },
  muted: { color: theme.colors.secondaryText },
});
