import { Text, TextInput, StyleSheet, ScrollView, Pressable, Alert, View, Image, ActivityIndicator } from "react-native";
import DateTimePicker from '@react-native-community/datetimepicker';
import { useState } from "react";
import api from "../../services/api";
import { useRouter } from "expo-router";
import { CameraView, useCameraPermissions } from "expo-camera";
import * as ImagePicker from "expo-image-picker";

export default function VisitorRegistration() {
  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [email, setEmail] = useState("");
  const [from, setFrom] = useState("");
  const [visitingCompany, setVisitingCompany] = useState("");
  const [hostName, setHostName] = useState("");
  const [purpose, setPurpose] = useState("");
  const [visitDate, setVisitDate] = useState(new Date());
  const [arrivalTime, setArrivalTime] = useState("");
  const [duration, setDuration] = useState("");
  const [entryGate, setEntryGate] = useState("");
  const [idType, setIdType] = useState("");
  const [idNumber, setIdNumber] = useState("");
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [photo, setPhoto] = useState(null);
  const [showCamera, setShowCamera] = useState(false);
  const [cameraPermission, requestCameraPermission] = useCameraPermissions();
  const [cameraRef, setCameraRef] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const onChangeDate = (event, selectedDate) => {
    setShowDatePicker(false);
    if (event.type === 'dismissed' || !selectedDate) {
      return;
    }
    setVisitDate(selectedDate);
    setShowTimePicker(true);
  };

  const onChangeTime = (event, selectedTime) => {
    setShowTimePicker(false);
    if (event.type === 'dismissed' || !selectedTime) {
      return;
    }
    const combinedDateTime = new Date(visitDate);
    combinedDateTime.setHours(selectedTime.getHours());
    combinedDateTime.setMinutes(selectedTime.getMinutes());
    setVisitDate(combinedDateTime);
    const timeString = combinedDateTime.toLocaleTimeString('en-GB', {
      hour: '2-digit',
      minute: '2-digit'
    });
    setArrivalTime(timeString);
  };

  const takePhoto = async () => {
    if (!cameraPermission?.granted) {
      const permission = await requestCameraPermission();

      if (!permission.granted) {
        Alert.alert("Camera Permission", "Camera permission required");
        return;
      }
    }

    setShowCamera(true);
  };

  const capturePhoto = async () => {

    if (!cameraRef) {
      return;
    }
    const photo = await cameraRef.takePictureAsync({
      quality: 0.5,
      base64: false
    });

    if (photo?.uri) {
      setPhoto(photo.uri);
      setShowCamera(false);
    }
  };

  const choosePhoto = async () => {

    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert("Permission Required", "Allow access to photos");
      return;
    }

    const result =
      await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

    if (!result.canceled) {

      setPhoto(
        result.assets[0].uri
      );
    }
  };

  const handleSubmit = async () => {
    if (isLoading) return;
    try {
      if (!fullName || !phoneNumber || !from || !visitingCompany || !duration || !entryGate
        || !idType || !idNumber || !purpose || !hostName || !visitDate || !photo) {
        Alert.alert("Validation Error", "Please fill required fields");
        return;
      }
      setIsLoading(true)

      const formData = new FormData();
      const finalArrivalTime = arrivalTime || visitDate.toLocaleTimeString('en-GB', {
        hour: '2-digit',
        minute: '2-digit'
      });
      formData.append("fullName", fullName);
      formData.append("phoneNumber", phoneNumber);
      formData.append("email", email || "");
      formData.append("from", from || "");
      formData.append("visitingCompany", visitingCompany || "");
      formData.append("hostName", hostName);
      formData.append("purpose", purpose || "");
      const formattedDate = visitDate.toISOString().split('T')[0]; // "2026-08-24"
      formData.append("visitDate", formattedDate);
      formData.append("arrivalTime", finalArrivalTime);
      formData.append("duration", duration || "");
      formData.append("entryGate", entryGate || "");
      formData.append("idType", idType || "");
      formData.append("idNumber", idNumber || "");
      if (photo) {
        formData.append("photo", {
          uri: photo,
          name: `visitor_${Date.now()}.jpg`,
          type: "image/jpeg",
        });
      }
      console.log("formData==========>", formData)
      const response = await api.post("/visitors", formData);
      console.log(response.data);
      const { requestId, status } = response.data;

      console.log("requestId==========>", requestId);
      console.log("status===============>", status);

      router.replace({
        pathname: "/visitor/submitted",
        params: {
          requestId: String(requestId),
          status: String(status),
        },
      });

      Alert.alert("Success", "Request submitted successfuly");
    } catch (error) {
      console.error("error=========>", error);
      Alert.alert("Error", "Unable to submit your visit request");
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Visitor Registration</Text>

      <Text style={styles.sectionTitle}>Personal Details</Text>
      <Text style={styles.sectionTitle}> Visitor Photo * </Text>

      {showCamera ? (
        <View style={styles.cameraContainer}>

          <CameraView ref={(ref) => setCameraRef(ref)}
            style={styles.camera} facing="front" />
          <Pressable style={styles.captureButton}
            onPress={capturePhoto}>
            <Text style={styles.captureText}>Take Photo </Text>
          </Pressable>

        </View>
      ) : (
        <View>

          {photo && (
            <Image source={{ uri: photo }}
              style={styles.photoPreview} />
          )}

          <Pressable style={styles.photoButton} onPress={takePhoto}>
            <Text style={styles.photoButtonText}>
              Take Live Photo
            </Text>
          </Pressable>

          <Pressable style={styles.photoButton} onPress={choosePhoto} >
            <Text style={styles.photoButtonText}>
              Choose From Device
            </Text>
          </Pressable>

        </View>

      )}

      <Text style={styles.label}>Name *</Text>
      <TextInput style={styles.input} placeholder="Enter your name" value={fullName}
        onChangeText={setFullName} />

      <Text style={styles.label}>Phone Number *</Text>
      <TextInput style={styles.input}
        placeholder="Enter phone number"
        keyboardType="phone-pad"
        value={phoneNumber} onChangeText={setPhoneNumber} />

      <Text style={styles.label}>Email Address</Text>
      <TextInput style={styles.input}
        placeholder="Enter email address"
        keyboardType="email-address" value={email}
        onChangeText={setEmail} />

      <Text style={styles.label}>From (City/Company) *</Text>
      <TextInput style={styles.input}
        placeholder="Enter city or company" value={from}
        onChangeText={setFrom} />

      <Text style={styles.label}>Date & Time of Visit *</Text>
      <Pressable style={styles.input}
        onPress={() => setShowDatePicker(true)}>
        <Text style={{ color: '#000', fontSize: 16 }}>
          {visitDate
            ? visitDate.toLocaleString('en-GB', {
              day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit'
            }) : 'Select Date & Time'}
        </Text>
      </Pressable>

      {showDatePicker && (
        <DateTimePicker value={visitDate instanceof Date ? visitDate : new Date()}
          mode="date" onChange={onChangeDate} />
      )}
      {showTimePicker && (
        <DateTimePicker
          value={visitDate instanceof Date ? visitDate : new Date()}
          mode="time" onChange={onChangeTime} />
      )}

      <Text style={styles.label}>Duration *</Text>
      <TextInput style={styles.input}
        placeholder="Ex: 2 hours 30 mins"
        value={duration} onChangeText={setDuration} />

      <Text style={styles.label}>Visiting Company *</Text>
      <TextInput style={styles.input}
        placeholder="Select visiting company" value={visitingCompany}
        onChangeText={setVisitingCompany} />

      <Text style={styles.label}>Entry Gate *</Text>
      <TextInput style={styles.input}
        placeholder="Enter entry gate" value={entryGate}
        onChangeText={setEntryGate} />

      <Text style={styles.label}>Host Name *</Text>
      <TextInput style={styles.input}
        placeholder="Enter host name" value={hostName}
        onChangeText={setHostName} />

      <Text style={styles.label}>Purpose of Visit *</Text>
      <TextInput style={styles.input}
        placeholder="Enter purpose" value={purpose}
        onChangeText={setPurpose} />

      <Text style={styles.sectionTitle}>Identification</Text>

      <Text style={styles.label}>Valid ID *</Text>
      <TextInput style={styles.input}
        placeholder="Ex: Adhaar / Pan Card"
        value={idType} onChangeText={setIdType} />

      <Text style={styles.label}>ID Number *</Text>
      <TextInput style={styles.input}
        placeholder="Enter ID number"
        value={idNumber} onChangeText={setIdNumber} />

      <Pressable style={[styles.submitButton, isLoading && styles.submitButtonDisabled]}
        onPress={handleSubmit} disabled={isLoading}>
        {isLoading ? (
          <ActivityIndicator color="white" />
        ) : (
          <Text style={styles.submitText}>Submit Visit Request</Text>
        )}
      </Pressable>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 40,
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 25,
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: "bold",
    marginTop: 20,
    marginBottom: 15,
  },

  label: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 6,
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 13,
    fontSize: 16,
    marginBottom: 16,
  },

  submitButton: {
    backgroundColor: "#222",
    padding: 16,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 20,
  },
  submitButtonDisabled: {
    backgroundColor: "#888",
  },

  submitText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
  cameraContainer: {
    height: 350,
    marginBottom: 20,
    borderRadius: 12,
    overflow: "hidden",
  },

  camera: {
    flex: 1,
  },

  captureButton: {
    position: "absolute",
    bottom: 20,
    alignSelf: "center",
    backgroundColor: "#222",
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 30,
  },

  captureText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },

  photoPreview: {
    width: 150,
    height: 150,
    borderRadius: 75,
    alignSelf: "center",
    marginBottom: 15,
  },

  photoButton: {
    backgroundColor: "#444",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 10,
  },

  photoButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
});