import { StyleSheet } from "react-native";
import { Text, View } from "../theme";
import {useAuth}  from '../context/AuthContext'

export default function ScreenHome() {
  const { user} = useAuth()
  console.log(user?.providerData)

  return (
    <View style={styles.container}>
      <Text style={styles.title}>hi ScreenHome</Text>
      <Text variant='bodyMuted'  style={styles.title}>{user?.email}</Text>
      <Text variant='bodyMuted' style={styles.title}>{user?.uid}</Text>
      <Text variant='bodyMuted' style={styles.title}>{user?.photoURL}</Text>
      
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 24,
  },
  title: {
    fontSize: 20,
    fontWeight: "600",
  },
});
