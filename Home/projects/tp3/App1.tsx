import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StatusBar,
} from "react-native";

interface Task {
  id: string;
  title: string;
  time: string;
  done: boolean;
}

type TabKey = "accueil" | "profil";

export default function App() {
  const [activeTab, setActiveTab] = useState<TabKey>("accueil");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [tasks, setTasks] = useState<Task[]>([
    { id: "1", title: "Réunion équipe produit", time: "10:30", done: true },
    { id: "2", title: "Valider les maquettes UI", time: "14:00", done: false },
    {
      id: "3",
      title: "Revue de code React Native",
      time: "16:15",
      done: false,
    },
  ]);
  const [newTask, setNewTask] = useState<string>("");

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task,
      ),
    );
  };

  const addTask = () => {
    if (!newTask.trim()) return;
    setTasks((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        title: newTask.trim(),
        time: "Aujourd’hui",
        done: false,
      },
    ]);
    setNewTask("");
  };

  const filteredTasks = tasks.filter((t) =>
    t.title.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F8FAFC" />

      {/* En-tête */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Bonjour 👋</Text>
          <Text style={styles.headerTitle}>Tableau de bord</Text>
        </View>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>JD</Text>
        </View>
      </View>

      {/* Contenu principal selon l'onglet actif */}
      {activeTab === "accueil" && (
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {/* Barre de recherche */}
          <TextInput
            style={styles.searchInput}
            placeholder="Rechercher une tâche..."
            placeholderTextColor="#94A3B8"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />

          {/* Cartes de statistiques */}
          <View style={styles.statsRow}>
            <View style={[styles.statCard, { backgroundColor: "#2563EB" }]}>
              <Text style={styles.statNumber}>{tasks.length}</Text>
              <Text style={styles.statLabel}>Total tâches</Text>
            </View>
            <View style={[styles.statCard, { backgroundColor: "#0F172A" }]}>
              <Text style={styles.statNumber}>
                {tasks.filter((t) => t.done).length}
              </Text>
              <Text style={styles.statLabel}>Terminées</Text>
            </View>
          </View>

          {/* Ajout rapide */}
          <Text style={styles.sectionTitle}>Ajouter une tâche</Text>
          <View style={styles.addRow}>
            <TextInput
              style={styles.addInput}
              placeholder="Nouvelle tâche..."
              placeholderTextColor="#94A3B8"
              value={newTask}
              onChangeText={setNewTask}
              onSubmitEditing={addTask}
            />
            <TouchableOpacity style={styles.addButton} onPress={addTask}>
              <Text style={styles.addButtonText}>+</Text>
            </TouchableOpacity>
          </View>

          {/* Liste des éléments */}
          <Text style={styles.sectionTitle}>Activités récentes</Text>
          {filteredTasks.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.card}
              onPress={() => toggleTask(item.id)}
              activeOpacity={0.7}
            >
              <View style={styles.cardLeft}>
                <View
                  style={[styles.checkbox, item.done && styles.checkboxChecked]}
                >
                  {item.done && <Text style={styles.checkmark}>✓</Text>}
                </View>
                <View>
                  <Text
                    style={[
                      styles.cardTitle,
                      item.done && styles.cardTitleDone,
                    ]}
                  >
                    {item.title}
                  </Text>
                  <Text style={styles.cardSubtitle}>{item.time}</Text>
                </View>
              </View>
              <Text style={styles.badge}>
                {item.done ? "Fait" : "En cours"}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}

      {activeTab === "profil" && (
        <View style={styles.centerContent}>
          <View style={styles.largeAvatar}>
            <Text style={styles.largeAvatarText}>JD</Text>
          </View>
          <Text style={styles.profileName}>Jean Dupont</Text>
          <Text style={styles.profileRole}>Développeur Mobile</Text>

          <View style={styles.infoBox}>
            <Text style={styles.infoRow}>Email : jean.dupont@exemple.com</Text>
            <Text style={styles.infoRow}>Statut : Actif</Text>
            <Text style={styles.infoRow}>Version : 1.0.0</Text>
          </View>
        </View>
      )}

      {/* Barre de navigation inférieure */}
      <View style={styles.tabBar}>
        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => setActiveTab("accueil")}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === "accueil" && styles.tabTextActive,
            ]}
          >
            🏠 Accueil
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => setActiveTab("profil")}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === "profil" && styles.tabTextActive,
            ]}
          >
            👤 Profil
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
  },
  greeting: {
    fontSize: 14,
    color: "#64748B",
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#0F172A",
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#DBEAFE",
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: {
    color: "#1D4ED8",
    fontWeight: "700",
    fontSize: 15,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  searchInput: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 15,
    color: "#0F172A",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginBottom: 16,
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
    gap: 12,
  },
  statCard: {
    flex: 1,
    borderRadius: 16,
    padding: 18,
  },
  statNumber: {
    fontSize: 28,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  statLabel: {
    fontSize: 13,
    color: "#E2E8F0",
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "600",
    color: "#0F172A",
    marginBottom: 10,
  },
  addRow: {
    flexDirection: "row",
    marginBottom: 20,
    gap: 10,
  },
  addInput: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    fontSize: 15,
    color: "#0F172A",
  },
  addButton: {
    backgroundColor: "#2563EB",
    width: 46,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  addButtonText: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "600",
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 16,
    marginBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  cardLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    flex: 1,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: "#CBD5E1",
    justifyContent: "center",
    alignItems: "center",
  },
  checkboxChecked: {
    backgroundColor: "#2563EB",
    borderColor: "#2563EB",
  },
  checkmark: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 13,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: "#0F172A",
  },
  cardTitleDone: {
    textDecorationLine: "line-through",
    color: "#94A3B8",
  },
  cardSubtitle: {
    fontSize: 12,
    color: "#64748B",
    marginTop: 2,
  },
  badge: {
    fontSize: 12,
    fontWeight: "600",
    color: "#2563EB",
    backgroundColor: "#EFF6FF",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  centerContent: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 40,
  },
  largeAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#2563EB",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 14,
  },
  largeAvatarText: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "700",
  },
  profileName: {
    fontSize: 22,
    fontWeight: "700",
    color: "#0F172A",
  },
  profileRole: {
    fontSize: 14,
    color: "#64748B",
    marginBottom: 24,
  },
  infoBox: {
    width: "100%",
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 18,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    gap: 12,
  },
  infoRow: {
    fontSize: 15,
    color: "#334155",
  },
  tabBar: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#E2E8F0",
    paddingVertical: 12,
  },
  tabItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  tabText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#64748B",
  },
  tabTextActive: {
    color: "#2563EB",
  },
});
