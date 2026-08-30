import { useEffect, useState, useLayoutEffect } from "react";
import { View, Text, Pressable, StyleSheet, Alert, BackHandler } from "react-native";
import { useNavigation, useRouter } from "expo-router";
import api from "../../services/api";
import { removeToken } from "../../services/authStorage";

export default function StaffDashboard() {
    const router = useRouter();
    const navigation = useNavigation();
    const [totalVisitors, setTotalVisitors] = useState(0);
    const [pendingVisitors, setPendingVisitors] = useState(0);
    useLayoutEffect(() => {
        navigation.setOptions({
            headerShown: false,
        });
    }, [navigation]);

    useEffect(() => {
        const backAction = () => {
            Alert.alert("Exit Application", "Are you sure you want to exit the app?",
                [
                    { text: "Cancel", onPress: () => null },
                    { text: "YES", onPress: () => BackHandler.exitApp() },
                ]
            );
            return true;
        };
        const backHandler = BackHandler.addEventListener("hardwareBackPress", backAction);
        return () => backHandler.remove();
    }, []);

    useEffect(() => {
        getVisitorCount();
    }, []);

    const getVisitorCount = async () => {
        try {
            const response = await api.get("/visitors/count");
            setTotalVisitors(response.data.totalVisitors);
        } catch (error) {
            console.error("error========>", error);
            Alert.alert("Error", "Unable to get visitor count");
        }
    };

    const handleLogout = async () => {
        await removeToken();
        router.replace("/");
    };

    return (
        <View style={styles.container}>

            <Text style={styles.title}>Visitor Management</Text>
            <Pressable style={styles.button} onPress={
                () => router.push("/staff/scanner")}>
                <Text style={styles.buttonText}> Scan Visitor QR </Text>
            </Pressable>

            <Pressable style={[styles.button]} onPress={
                () => router.push("/visitor/register")}>
                <Text style={styles.buttonText}> Add New Visitor</Text>
            </Pressable>

            <Text style={styles.label}> Total Visitors</Text>
            <Text style={styles.count}>{totalVisitors}</Text>

            <Pressable style={styles.button} onPress={
                () => router.push("/staff/visitors")}>
                <Text style={styles.buttonText}>
                    View All Visitors</Text>
            </Pressable>

            <Pressable style={styles.logoutButton}
                onPress={handleLogout}>
                <Text style={styles.logoutText}>
                    Logout </Text>
            </Pressable>

        </View>
    );
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 24,
    },

    title: {
        fontSize: 28,
        fontWeight: "bold",
        marginBottom: 40,
    },

    label: {
        fontSize: 18,
        marginBottom: 10,
    },

    count: {
        fontSize: 40,
        fontWeight: "bold",
        marginBottom: 40,
    },

    logoutButton: {
        backgroundColor: "#222",
        paddingVertical: 14,
        paddingHorizontal: 40,
        borderRadius: 8,
    },

    logoutText: {
        color: "white",
        fontSize: 16,
        fontWeight: "bold",
    },
    button: {
        backgroundColor: "#444",
        paddingVertical: 14,
        paddingHorizontal: 30,
        borderRadius: 8,
        marginBottom: 15,
    },

    buttonText: {
        color: "white",
        fontSize: 16,
        fontWeight: "bold",
    },
});