import { useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
} from "react-native";
import { useNavigation, type NavigationProp } from "@react-navigation/native";
import { signInWithEmailAndPassword } from "@firebase/auth";
import { auth } from "../firebase/firebase";
import {
  Pressable,
  Text,
  View,
  TextInput,
  getPressableTextColor,
  useAppTheme,
} from "../theme";

type AppTabParamList = {
  Home: undefined;
};

function getSignInErrorMessage(error: unknown): string {
  if (typeof error === "object" && error !== null && "code" in error) {
    switch (error.code) {
      case "auth/invalid-email":
        return "El correo no tiene un formato válido.";
      case "auth/user-not-found":
        return "No existe una cuenta con ese correo.";
      case "auth/wrong-password":
      case "auth/invalid-credential":
        return "Correo o contraseña incorrectos.";
      case "auth/user-disabled":
        return "Esta cuenta está deshabilitada.";
      case "auth/too-many-requests":
        return "Demasiados intentos. Espera un momento e inténtalo de nuevo.";
      case "auth/network-request-failed":
        return "No se pudo conectar. Revisa tu conexión a internet.";
    }
  }

  if (error instanceof Error && error.message) {
    return error.message;
  }

  return "No se pudo iniciar sesión. Inténtalo de nuevo.";
}

const ScreenSession = () => {
  const navigation = useNavigation<NavigationProp<AppTabParamList>>();
  const { colors } = useAppTheme();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSignIn() {
    setErrorMessage("");

    if (!email.trim() || !password.trim()) {
      setErrorMessage("Ingresa tu correo y constreña.");
      return;
    }
    setIsLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      // navigation.navigate("Home");
    } catch (error) {
      console.error("Error al iniciar sesion:", error);
      setErrorMessage(getSignInErrorMessage(error));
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
          <View style={styles.heading}>
            <Text variant="title">Bienvenido</Text>
            <Text variant="bodyMuted">
              Inicia sesión con tu correo y constraseña.
            </Text>
          </View>

          {/* formulario */}
          <View style={styles.form}>
            {errorMessage ? (
              <View accessibilityRole="alert" variant="error">
                <Text variant="error">{errorMessage}</Text>
              </View>
            ) : null}

            {/* correo electronico */}
            <View>
              <Text variant="label">Correo Electronico</Text>
              <TextInput
                value={email}
                onChangeText={setEmail}
                variant={errorMessage ? "error" : "default"}
                placeholder="tu@email.com"
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
              />
            </View>
            {/* constreña */}
            <View>
              <Text variant="label">Contraseña</Text>
              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="tu Constraseña"
                secureTextEntry
                autoCapitalize="none"
                autoCorrect={false}
                variant={errorMessage ? "error" : "default"}
              />
            </View>
            <Pressable
              accessibilityRole="button"
              disabled={isLoading}
              onPress={handleSignIn}
              style={styles.button}
              variant="primary"
            >
              {isLoading ? (
                <ActivityIndicator
                  color={getPressableTextColor("primary", colors)}
                />
              ) : (
                <Text
                  style={{ color: getPressableTextColor("primary", colors) }}
                >
                  Iniciar Sesion
                </Text>
              )}
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
  },
  container: {
    width: "100%",
    maxWidth: 480,
    alignSelf: "center",
    padding: 24,
  },
  heading: {
    gap: 8,
    marginBottom: 32,
  },
  form: {
    gap: 20,
  },
  button: {
    minHeight: 48,
    alignItems: "center",
    justifyContent: "center",
  },
});

export default ScreenSession;
