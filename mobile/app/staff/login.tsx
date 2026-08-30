import { View, Text, TextInput, Pressable, StyleSheet, Alert } from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";
import { saveToken } from "../../services/authStorage";
import api from "../../services/api";

export default function StaffLogin() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async () => {
        if (!email || !password) {
            Alert.alert("Error", "Please enter Email and password");
            return;
        }

        try {
            const response = await api.post("/auth/login", { email, password });
            console.log("response=======>",response.data);

            const { token } = response.data;
            await saveToken(token);
            Alert.alert("Success", "Login successful");
            router.replace("/staff/dashboard");
        } catch (error) {
            console.log("error========>", error);
            Alert.alert("Login Failed", "Invalid email or password");
        }
    };

    return (
        <View style={styles.container}>

            <Text style={styles.title}> Staff Login </Text>

            <Text style={styles.label}> Email</Text>
            <TextInput style={styles.input} placeholder="Enter email"
                autoCapitalize="none" value={email} onChangeText={setEmail} />

            <Text style={styles.label}>Password</Text>
            <TextInput style={styles.input} placeholder="Enter password"
                secureTextEntry value={password}
                onChangeText={setPassword} />

            <Pressable style={styles.button}
                onPress={handleLogin}>
                <Text style={styles.buttonText}>Login</Text>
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
        marginBottom: 30,
        textAlign: "center",
    },

    label: {
        fontSize: 15,
        marginBottom: 6,
    },

    input: {
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 8,
        padding: 14,
        marginBottom: 18,
    },

    button: {
        backgroundColor: "#222",
        padding: 16,
        borderRadius: 8,
        alignItems: "center",
    },

    buttonText: {
        color: "white",
        fontSize: 16,
        fontWeight: "bold",
    },
});