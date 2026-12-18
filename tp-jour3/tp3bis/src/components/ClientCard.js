import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import theme from "../theme";

export default function ClientCard({ client, onPress }) {
  const isActive = client.status === "Actif";

  return (
    <TouchableOpacity onPress={onPress} style={styles.card}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{client.name.charAt(0)}</Text>
      </View>
      <View style={styles.info}>
        <Text style={styles.name}>{client.name}</Text>
        <Text style={styles.company}>{client.company}</Text>
        <Text style={styles.revenue}>CA : {client.revenue}</Text>
      </View>
      <View
        style={[
          styles.status,
          isActive ? styles.activeStatus : styles.prospectStatus,
        ]}
      >
        <Text
          style={[
            styles.statusText,
            isActive ? styles.activeText : styles.prospectText,
          ]}
        >
          {client.status}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.colors.surface,
    padding: 14,
    borderRadius: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: theme.colors.avatarBackground,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  avatarText: {
    fontSize: 18,
    fontWeight: "700",
    color: theme.colors.avatarText,
  },
  info: { flex: 1 },
  name: { fontSize: 16, fontWeight: "700", color: theme.colors.text },
  company: { fontSize: 13, color: theme.colors.secondaryText, marginTop: 2 },
  revenue: {
    fontSize: 12,
    fontWeight: "600",
    color: theme.colors.primary,
    marginTop: 4,
  },
  status: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  activeStatus: { backgroundColor: theme.colors.activeBackground },
  prospectStatus: { backgroundColor: theme.colors.prospectBackground },
  statusText: { fontSize: 12, fontWeight: "700" },
  activeText: { color: theme.colors.activeText },
  prospectText: { color: theme.colors.prospectText },
});
