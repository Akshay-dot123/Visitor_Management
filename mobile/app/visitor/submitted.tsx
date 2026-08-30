import { View, Text, StyleSheet } from "react-native";
import { useLocalSearchParams } from "expo-router";
import QRCode from "react-native-qrcode-svg";

export default function SubmittedScreen() {
  const { requestId, status } = useLocalSearchParams();

  return (
    <View style={styles.container}>
      <Text>Please take a screenshot of this to verify</Text>
      <QRCode value={requestId} size={200} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems:"center",
    justifyContent: "center",
    padding: 24,
  }
});