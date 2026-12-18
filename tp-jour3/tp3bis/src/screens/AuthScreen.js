import React, { useState } from "react";
import {
  Alert,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { SafeAreaView } from "react-native-safe-area-context";
import { useCRM } from "../context/CRMContext";
import theme from "../theme";

export default function AuthScreen() {
  const { login } = useCRM();
  const [isRegister, setIsRegister] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("demo@entreprise.com");
  const [password, setPassword] = useState("123456");

  const handleSubmit = () => {
    if (!email.trim() || !password.trim() || (isRegister && !fullName.trim())) {
      Alert.alert("Champs requis", "Veuillez remplir tous les champs.");
      return;
    }
    login({
      name: isRegister ? fullName.trim() : "Thomas Mercier",
      email: email.trim(),
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.card}>
        <View style={styles.logo}>
          <Ionicons name="briefcase" size={32} color={theme.colors.primary} />
        </View>
        <Text style={styles.title}>
          {isRegister ? "Créer un compte" : "Connexion CRM"}
        </Text>
        <Text style={styles.subtitle}>
          {isRegister
            ? "Inscrivez-vous pour gérer votre portefeuille clients"
            : "Accédez à votre espace professionnel"}
        </Text>
        {isRegister && (
          <TextInput
            style={styles.input}
            placeholder="Nom complet"
            value={fullName}
            onChangeText={setFullName}
          />
        )}
        <TextInput
          style={styles.input}
          placeholder="Adresse e-mail"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />
        <TextInput
          style={styles.input}
          placeholder="Mot de passe"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />
        <TouchableOpacity style={styles.primaryButton} onPress={handleSubmit}>
          <Text style={styles.primaryText}>
            {isRegister ? "S'inscrire" : "Se connecter"}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.switchButton}
          onPress={() => setIsRegister((current) => !current)}
        >
          <Text style={styles.switchText}>
            {isRegister
              ? "Déjà un compte ? Se connecter"
              : "Pas encore de compte ? S'inscrire"}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.authBackground,
    justifyContent: "center",
    padding: 20,
  },
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: 20,
    padding: 24,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  logo: {
    width: 60,
    height: 60,
    borderRadius: 16,
    backgroundColor: "#EFF6FF",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  title: { fontSize: 24, fontWeight: "700", color: theme.colors.text },
  subtitle: {
    fontSize: 14,
    color: theme.colors.secondaryText,
    marginTop: 4,
    marginBottom: 20,
  },
  input: {
    backgroundColor: theme.colors.background,
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    marginBottom: 14,
    color: theme.colors.text,
  },
  primaryButton: {
    backgroundColor: theme.colors.primary,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 6,
  },
  primaryText: { color: theme.colors.surface, fontSize: 16, fontWeight: "700" },
  switchButton: { marginTop: 16, alignItems: "center" },
  switchText: {
    color: theme.colors.primary,
    fontSize: 14,
    fontWeight: "600",
  },
});
