import { Link, router } from "expo-router";
import { Text, View, StyleSheet, TouchableOpacity } from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { useCameraPermissions } from "expo-camera";

export default function Index() {
  const [permission, requestPermission] = useCameraPermissions();
  
  const isPermissionGranted = Boolean(permission?.granted)
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>qr code Scanner.</Text>
      <Text style={{ gap: 20 }}>
        <TouchableOpacity onPress={requestPermission}>
          <Text style={styles.button}>Request Permission</Text>
        </TouchableOpacity>

        <Link href={"/scanner"} asChild>
        <TouchableOpacity
          disabled={!isPermissionGranted}>
          <Text style={styles.button}>Scan Code</Text>
          </TouchableOpacity>
        </Link>
      </Text>
    </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-around",
    alignItems: "center",
    padding: 80
  },
  title: {
    color: 'black',
    fontSize: 24,
    fontWeight: "bold",
  },
  button: {
    color: 'blue',
    fontSize: 18,
    textAlign: "center"
    
  },

});