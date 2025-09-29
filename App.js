import React from "react";
import { AuthProvider } from "./contexts/AuthContext";
import AppNavigator from "./navigation/AppNavigator";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
export default function App() {
  return (
    <AuthProvider>
      <SafeAreaProvider>
          <SafeAreaView style={{ flex: 1, backgroundColor: "#000" }} >
            <AppNavigator />
          </SafeAreaView>
        </SafeAreaProvider>
      
    </AuthProvider>
  );
}
