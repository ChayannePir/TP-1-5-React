import React from "react";
import { useCRM } from "../context/CRMContext";
import AuthScreen from "../screens/AuthScreen";
import TabNavigator from "./TabNavigator";

export default function RootNavigator() {
  const { user } = useCRM();
  return user ? <TabNavigator /> : <AuthScreen />;
}
