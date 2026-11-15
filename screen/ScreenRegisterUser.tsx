import { useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
} from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";

import { registerWithEmail } from '../firebase/firebase';
import {
  Pressable,
  Text,
  TextInput,
  View,
  getPressableTextColor,
  useAppTheme,
} from "../theme";

export type PublicStackParamList = {
  Welcome: undefined;
  Login: undefined;
  RegisterUser: undefined;
};

type Props = NativeStackScreenProps<PublicStackParamList, "RegisterUser">;

function getRegisterErrorMessage(error: unknown): string {
  if (typeof error === "object" && error !== null && "code" in error) {
    switch ((error as { code: string }).code) {
      case "auth/email-already-in-use":
        return "Ya existe una cuenta con ese correo.";
      case "auth/invalid-email":
        return "El correo no tiene un formato válido.";
      case "auth/weak-password":
        return "La contraseña debe tener al menos 6 caracteres.";
      case "auth/network-request-failed":
        return "No se pudo conectar. Revisa tu conexión.";
    }
  }
  if (error instanceof Error && error.message) return error.message;
  return "No se pudo crear la cuenta. Inténtalo de nuevo.";
}

export default function ScreenRegisterUser({ navigation }: Props) {
  const { colors } = useAppTheme();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  async function handleRegister() {
    setErrorMessage("");

    if (!email.trim() || !password || !confirm) {
      setErrorMessage("Completa todos los campos.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMessage("El correo no tiene un formato válido.");
      return;
    }
    if (password.length < 6) {
      setErrorMessage("La contraseña debe tener al menos 6 caracteres.");
      return;
    }
    if (password !== confirm) {
      setErrorMessage("Las contraseñas no coinciden.");
      return;
    }

    setIsLoading(true);
    try {
      await registerWithEmail(email, password);
    } catch (error) {
      setErrorMessage(getRegisterErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={[styles.flex, { backgroundColor: colors.background }]}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.container}>
          <Text variant="title">Crear cuenta</Text>
          <Text variant="bodyMuted" style={{ marginBottom: 24 }}>
            Regístrate con tu correo para empezar.
          </Text>

          {errorMessage ? (
            <View accessibilityRole="alert" variant="error" style={{ marginBottom: 16 }}>
              <Text variant="error">{errorMessage}</Text>
            </View>
          ) : null}

          <View style={{ gap: 16 }}>
            <View>
              <Text variant="label">Correo electrónico</Text>
              <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder="usuario@correo.com"
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                variant={errorMessage ? "error" : "default"}
              />
            </View>

            <View>
              <Text variant="label">Contraseña</Text>
              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="Mínimo 6 caracteres"
                secureTextEntry
                autoCapitalize="none"
                variant={errorMessage ? "error" : "default"}
              />
            </View>

            <View>
              <Text variant="label">Confirmar contraseña</Text>
              <TextInput
                value={confirm}
                onChangeText={setConfirm}
                placeholder="Repite la contraseña"
                secureTextEntry
                autoCapitalize="none"
                variant={errorMessage ? "error" : "default"}
              />
            </View>

            <Pressable
              variant="primary"
              disabled={isLoading}
              onPress={handleRegister}
              style={styles.button}
            >
              {isLoading ? (
                <ActivityIndicator
                  color={getPressableTextColor("primary", colors)}
                />
              ) : (
                <Text style={{ color: getPressableTextColor("primary", colors) }}>
                  Crear cuenta
                </Text>
              )}
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scrollContent: { flexGrow: 1, justifyContent: "center" },
  container: {
    width: "100%",
    maxWidth: 480,
    alignSelf: "center",
    padding: 24,
  },
  button: {
    minHeight: 48,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
  },
});