import React, { useContext } from "react";
import { createStackNavigator } from "@react-navigation/stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";

import { AuthContext } from "../contexts/AuthContext";
import LoginScreen from "../screens/LoginScreen";
import FunctionsScreen from "../screens/FunctionsScreen";
import ProfileScreen from "../screens/ProfileScreen";
const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();
import { SvgXml } from "react-native-svg";
import { profileActiveXml, profileInactiveXml } from "../assets/icons/navIcon";
import { Ionicons } from "@expo/vector-icons";
const FunctionsStackNav = createStackNavigator();

function FunctionsStack() {
  return (
    <FunctionsStackNav.Navigator>
      <FunctionsStackNav.Screen
        name="FunctionsHome"
        component={FunctionsScreen}
        options={{ title: "All apps", headerShown: false }}
      />
    </FunctionsStackNav.Navigator>
  );
}
const MainTabs = () => (
  <Tab.Navigator
    screenOptions={({ route }) => ({
      headerShown: false,
      tabBarActiveTintColor: "#1976D2",
      tabBarInactiveTintColor: "#9CA3AF",
      tabBarLabelStyle: { fontSize: 12, fontWeight: "600" },
      tabBarStyle: { height: 62, paddingBottom: 8, paddingTop: 6 },
      tabBarIcon: ({ color, focused, size }) => {
        const s = size ?? 22;
        if (route.name === "All apps") {
          return (
            <Ionicons
              name={focused ? "albums" : "albums-outline"}
              size={s}
              color={color}
            />
          );
        }
        return <SvgXml xml={focused ? profileActiveXml : profileInactiveXml} width={size} height={size} />
      },
    })}
  >
    <Tab.Screen name="All apps" component={FunctionsScreen} />
    <Tab.Screen name="Profile" component={ProfileScreen} />
  </Tab.Navigator>
);

export default function AppNavigator() {
  const { user } = useContext(AuthContext);

  return (
    <NavigationContainer>
      {user ? (
        <MainTabs />
      ) : (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Login" component={LoginScreen} />
        </Stack.Navigator>
      )}
    </NavigationContainer>
  );
}
