import React, { useState } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useCRM } from "../context/CRMContext";
import theme from "../theme";

export default function AddClientScreen({ navigation }) {
  const { addClient } = useCRM();
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [revenue, setRevenue] = useState("");
  const [status, setStatus] = useState("Prospect");
  const [notes, setNotes] = useState("");

  const handleSave = () => {
    if (!name.trim() || !company.trim()) {
      Alert.alert("Erreur", "Le nom et la société sont obligatoires.");
      return;
    }
    addClient({
      id: Date.now().toString(),
      name: name.trim(),
      company: company.trim(),
      email: email.trim() || "non-renseigne@client.com",
      phone: phone.trim() || "+33 6 -- -- -- --",
      revenue: revenue.trim() ? `${revenue.trim()} €` : "0 €",
      status,
      notes: notes.trim(),
    });
    navigation.goBack();
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.label}>Nom complet *</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex. Sophie Martin"
        value={name}
        onChangeText={setName}
      />
      <Text style={styles.label}>Société *</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex. Atelier Web"
        value={company}
        onChangeText={setCompany}
      />
      <Text style={styles.label}>E-mail</Text>
      <TextInput
        style={styles.input}
        placeholder="sophie@atelierweb.fr"
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />
      <Text style={styles.label}>Téléphone</Text>
      <TextInput
        style={styles.input}
        placeholder="+33 6 00 00 00 00"
        keyboardType="phone-pad"
        value={phone}
        onChangeText={setPhone}
      />
      <Text style={styles.label}>Chiffre d’affaires (€)</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex. 5000"
        keyboardType="numeric"
        value={revenue}
        onChangeText={setRevenue}
      />
      <Text style={styles.label}>Statut</Text>
      <View style={styles.statusRow}>
        {["Prospect", "Actif"].map((item) => (
          <TouchableOpacity
            key={item}
            style={[styles.statusChip, status === item && styles.statusChipActive]}
            onPress={() => setStatus(item)}
          >
            <Text
              style={[styles.statusText, status === item && styles.statusTextActive]}
            >
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      <Text style={styles.label}>Notes</Text>
      <TextInput
        style={[styles.input, styles.notes]}
        value={notes}
        onChangeText={setNotes}
        multiline
        placeholder="Informations complémentaires..."
      />
      <TouchableOpacity style={[styles.saveButton, styles.saveMargin]} onPress={handleSave}>
        <Text style={styles.saveText}>Enregistrer le client</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    padding: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#334155",
    marginBottom: 6,
  },
  input: {
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    marginBottom: 14,
    color: theme.colors.text,
  },
  notes: { height: 80, textAlignVertical: "top" },
  statusRow: { flexDirection: "row", gap: 8, marginBottom: 14 },
  statusChip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: theme.colors.border,
  },
  statusChipActive: { backgroundColor: theme.colors.primary },
  statusText: { fontSize: 13, fontWeight: "600", color: "#475569" },
  statusTextActive: { color: theme.colors.surface },
  saveButton: {
    backgroundColor: theme.colors.primary,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
  },
  saveMargin: { marginBottom: 40 },
  saveText: { color: theme.colors.surface, fontSize: 16, fontWeight: "700" },
});
