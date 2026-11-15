import * as React from "react";
import { ActivityIndicator } from "react-native";
import { StatusBar } from "expo-status-bar";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import { AuthProvider, useAuth } from "./context/AuthContext";
import { useAppTheme, View } from "./theme";

import ScreenWelcome from "./screen/ScreenWelcome";
import ScreenSession from "./screen/ScreenSession";
import ScreenRegisterUser, {
  type PublicStackParamList,
} from "./screen/ScreenRegisterUser";
import ScreenRegister from "./screen/ScreenRegister";
import ScreenHome from "./screen/ScreenHome";

const Stack = createNativeStackNavigator<PublicStackParamList>();
const Tab = createBottomTabNavigator<{ Home: undefined; registro: undefined }>();

function MyTab() {
  const { colors } = useAppTheme();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: true,
        headerStyle: { backgroundColor: colors.surface },
        headerTintColor: colors.text,
        headerTitleStyle: { color: colors.text },
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
        },
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.textMuted,
        sceneStyle: { backgroundColor: colors.background },
      }}
    >
      <Tab.Screen name="Home" component={ScreenHome} />
      <Tab.Screen
        name="registro"
        component={ScreenRegister}
        options={{ headerShown: false }}
      />
    </Tab.Navigator>
  );
}

function PublicStack() {
  const { colors } = useAppTheme();

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.surface },
        headerTintColor: colors.text,
        headerTitleStyle: { color: colors.text },
      }}
    >
      <Stack.Screen
        name="Welcome"
        component={ScreenWelcome}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Login"
        component={ScreenSession}
        options={{ title: "Iniciar sesión" }}
      />
      <Stack.Screen
        name="RegisterUser"
        component={ScreenRegisterUser}
        options={{ title: "Crear cuenta" }}
      />
    </Stack.Navigator>
  );
}

function RootNavigator() {
  const { user, loading } = useAuth();
  const { colors } = useAppTheme();

  if (loading) {
    return (
      <View variant="center" style={{ flex: 1 }}>
        <ActivityIndicator color={colors.accent} />
      </View>
    );
  }

  return user ? <MyTab /> : <PublicStack />;
}

export default function App() {
  const { mode, navigationTheme } = useAppTheme();

  return (
    <AuthProvider>
      <NavigationContainer theme={navigationTheme}>
        <RootNavigator />
        <StatusBar style={mode === "dark" ? "light" : "dark"} />
      </NavigationContainer>
    </AuthProvider>
  );
}