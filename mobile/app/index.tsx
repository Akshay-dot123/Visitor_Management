import { View, Text, StyleSheet, Pressable } from "react-native";
import { useRouter } from "expo-router";

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Visitor Management System</Text>

      <Pressable
        style={styles.button}
        onPress={() => router.push("/visitor/register")}
      >
        <Text style={styles.buttonText}>Register for a Visit</Text>
      </Pressable>

      <View style={styles.divider} />

      <Text style={styles.staffText}>Park Staff?</Text>

      <Pressable
        style={styles.staffButton}
        onPress={() => router.push("/staff/login")}
      >
        <Text style={styles.staffButtonText}>Staff Login</Text>
      </Pressable>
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
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 12,
  },

  subtitle: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 40,
  },

  button: {
    padding: 16,
    borderRadius: 8,
    marginBottom: 16,
    alignItems: "center",
    backgroundColor: "#222",
  },

  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },

  divider: {
    height: 1,
    backgroundColor: "#ddd",
    marginVertical: 30,
  },

  staffText: {
    textAlign: "center",
    marginBottom: 12,
    fontSize: 15,
  },

  staffButton: {
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#222",
  },

  staffButtonText: {
    fontSize: 16,
    fontWeight: "600",
  },
});