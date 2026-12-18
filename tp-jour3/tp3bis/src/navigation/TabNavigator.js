import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Ionicons from "@expo/vector-icons/Ionicons";
import ClientsNavigator from "./ClientsNavigator";
import ProfileScreen from "../screens/ProfileScreen";
import theme from "../theme";

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.secondaryText,
        tabBarStyle: {
          height: 60,
          paddingBottom: 8,
          paddingTop: 6,
        },
        tabBarIcon: ({ color, size }) => {
          const iconName = route.name === "ClientsTab" ? "people" : "person-circle";
          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen
        component={ClientsNavigator}
        name="ClientsTab"
        options={{ title: "Clients", tabBarLabel: "Clients" }}
      />
      <Tab.Screen
        component={ProfileScreen}
        name="ProfilTab"
        options={{
          title: "Mon Compte",
          tabBarLabel: "Mon Compte",
          headerShown: true,
          headerTitle: "Profil",
          headerStyle: { backgroundColor: theme.colors.surface },
          headerTintColor: theme.colors.text,
        }}
      />
    </Tab.Navigator>
  );
}
