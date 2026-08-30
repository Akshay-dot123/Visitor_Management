import { useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet, Alert } from "react-native";
import api from "../../services/api";

export default function Visitors() {
    const [visitors, setVisitors] = useState<any[]>([]);

    useEffect(() => {
        getVisitors();
    }, []);

    const getVisitors = async () => {
        try {
            const response = await api.get("/visitors");
            console.log("response=======>", response.data.visitors)
            setVisitors(response.data.visitors);
        } catch (error) {
            console.error(error);
            Alert.alert("Error", "Unable to get visitors");
        }
    };

    const renderVisitor = ({ item }: { item: any }) => {

        return (
            <View style={styles.card}>

                <Text style={styles.name}> {item.fullName}</Text>
                <Text>Company: {item.visitingCompany}</Text>
                <Text>Visit Date: {item.visitDate}</Text>
                <Text>Status: {item.status}</Text>
            </View>
        );
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>All Visitors</Text>
            <FlatList data={visitors}
                keyExtractor={(item) => item._id}
                renderItem={renderVisitor}/>
        </View>
    );
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        padding: 20,
    },

    title: {
        fontSize: 26,
        fontWeight: "bold",
        marginBottom: 20,
    },

    card: {
        borderWidth: 1,
        borderColor: "#ddd",
        borderRadius: 8,
        padding: 15,
        marginBottom: 12,
    },

    name: {
        fontSize: 18,
        fontWeight: "bold",
        marginBottom: 8,
    },
});