import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useCRM } from "../context/CRMContext";
import theme from "../theme";

export default function ProfileScreen() {
  const { user, logout } = useCRM();
  const initials = user.name
    .split(" ")
    .map((part) => part.charAt(0))
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <View style={styles.container}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{initials || "TM"}</Text>
      </View>
      <Text style={styles.name}>{user.name}</Text>
      <Text style={styles.role}>Commercial CRM</Text>
      <View style={styles.details}>
        <Text style={styles.detailRow}>Email : {user.email}</Text>
        <Text style={styles.detailRow}>Statut : Actif</Text>
        <Text style={styles.detailRow}>Version : 1.0.0</Text>
      </View>
      <TouchableOpacity onPress={logout} style={styles.logoutButton}>
        <Text style={styles.logoutText}>Se déconnecter</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    backgroundColor: theme.colors.background,
    padding: 20,
    paddingTop: 40,
  },
  avatar: {
    alignItems: "center",
    backgroundColor: theme.colors.primary,
    borderRadius: 40,
    height: 80,
    justifyContent: "center",
    marginBottom: 12,
    width: 80,
  },
  avatarText: {
    color: theme.colors.surface,
    fontSize: 32,
    fontWeight: "700",
  },
  name: {
    fontSize: 24,
    fontWeight: "700",
    color: theme.colors.text,
  },
  role: {
    color: theme.colors.secondaryText,
    marginTop: 4,
  },
  details: {
    width: "100%",
    marginTop: 24,
    marginBottom: 16,
    backgroundColor: theme.colors.surface,
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  detailRow: { fontSize: 15, color: "#1E293B", marginBottom: 6 },
  logoutButton: {
    width: "100%",
    backgroundColor: theme.colors.dangerBackground,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  logoutText: {
    color: theme.colors.danger,
    fontWeight: "700",
    fontSize: 15,
  },
});
