import { useState } from "react";
import { View, Text, StyleSheet, Pressable, Image } from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import api from "@/services/api";

export default function Scanner() {

    const [permission, requestPermission] = useCameraPermissions();
    const [scanned, setScanned] = useState(false);
    const [qrData, setQrData] = useState("");
    const [visitor, setVisitor] = useState(null);

    if (!permission) {
        return <View />;
    }

    if (!permission.granted) {
        return (
            <View style={styles.container}>

                <Text style={styles.text}>
                    Camera permission is required
                </Text>
                <Pressable style={styles.button}
                    onPress={requestPermission}>
                    <Text style={styles.buttonText}>Allow Camera</Text>
                </Pressable>

            </View>
        );
    }

    const handleBarcodeScanned = async ({ data }: { data: string }) => {
        if (scanned) {
            return;
        }
        // Stops scanning
        setScanned(true);
        setQrData(data);
        console.log("QR data ===========>", data);
        try {
            const response = await api.get(`/visitors/qr/${data}`);
            console.log("Visitor Data======>", response.data);
            setVisitor(response.data.visitor);
        } catch (error) {
            console.error("QR Error=============>", error);
        }
    };

    return (
        <View style={styles.container}>

            {!scanned && (<CameraView
                style={StyleSheet.absoluteFillObject}
                barcodeScannerSettings={{ barcodeTypes: ["qr"] }}
                onBarcodeScanned={handleBarcodeScanned} />)}

            <View style={styles.overlay}>
                {!scanned ? (
                    <Text style={styles.scanText}>
                        Scan Visitor QR Code
                    </Text>
                ) : (
                    <View style={styles.resultContainer}>
                        <Text style={styles.resultTitle}>
                            QR Scanned Successfully
                        </Text>
                        <Text style={styles.qrData}> {qrData}</Text>
                        <Image source={{ uri: visitor?.photoUrl }}
                            style={styles.photo} />
                        <Text>Name: {visitor?.fullName}</Text>
                        <Text>Status: {visitor?.status}</Text>
                        <Text>Host: {visitor?.hostName}</Text>
                        <Text>Company: {visitor?.visitingCompany}</Text>

                        <Pressable style={styles.button} onPress={
                            () => {
                                setScanned(false);
                                setQrData("");
                            }}>
                            <Text style={styles.buttonText}>Scan Again</Text>
                        </Pressable>

                    </View>
                )}
            </View>

        </View>
    );
}

const styles = StyleSheet.create({
    photo: {
        width: 200,
        height: 300,
        borderRadius: 50,
        marginBottom: 15,
    },
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },

    overlay: {
        position: "absolute",
        width: "100%",
        height: "100%",
        justifyContent: "center",
        alignItems: "center",
    },

    scanText: {
        color: "white",
        fontSize: 22,
        fontWeight: "bold",
    },

    resultContainer: {
        backgroundColor: "white",
        padding: 25,
        borderRadius: 12,
        width: "85%",
        alignItems: "center",
    },

    resultTitle: {
        fontSize: 22,
        fontWeight: "bold",
        marginBottom: 25,
    },

    label: {
        fontSize: 16,
        marginBottom: 8,
    },

    qrData: {
        fontSize: 18,
        fontWeight: "bold",
        marginBottom: 25,
    },

    text: {
        fontSize: 18,
        marginBottom: 20,
    },

    button: {
        backgroundColor: "#222",
        paddingVertical: 14,
        paddingHorizontal: 30,
        borderRadius: 8,
    },

    buttonText: {
        color: "white",
        fontSize: 16,
        fontWeight: "bold",
    },

});