import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AddClientScreen from "../screens/AddClientScreen";
import ClientDetailScreen from "../screens/ClientDetailScreen";
import ClientsListScreen from "../screens/ClientsListScreen";
import theme from "../theme";

const Stack = createNativeStackNavigator();

export default function ClientsNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: theme.colors.surface },
        headerTintColor: theme.colors.text,
        headerTitleStyle: { fontWeight: "700" },
        contentStyle: { backgroundColor: theme.colors.background },
      }}
    >
      <Stack.Screen
        component={ClientsListScreen}
        name="ClientsList"
        options={{ title: "Portefeuille Clients" }}
      />
      <Stack.Screen
        component={ClientDetailScreen}
        name="ClientDetail"
        options={{ title: "Fiche Client" }}
      />
      <Stack.Screen
        component={AddClientScreen}
        name="AddClient"
        options={{ title: "Nouveau Client" }}
      />
    </Stack.Navigator>
  );
}
