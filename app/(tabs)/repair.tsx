import { useRouter } from "expo-router";
import React from "react";
import {
  Dimensions,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const screenWidth = Dimensions.get("window").width;
const screenHeight = Dimensions.get("window").height;

export default function RepairScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* Top Box */}
      <View style={styles.mainBox}>
        <Text style={styles.mainTitle}>Repairs</Text>
      </View>

      {/* Sub-boxes */}
      <View style={styles.subContainer}>
        <TouchableOpacity
          style={styles.subBox}
          onPress={() => router.push("/RepairServices")}
        >
          <Text style={styles.subBoxText}>Repairs</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.subBox}
          onPress={() => router.push("/RecommendedShops")}
        >
          <Text style={styles.subBoxText}>Recommended{"\n"}Repair Shops</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: screenHeight * 0.1,
    alignItems: "center",
  },
  mainBox: {
    width: screenWidth * 0.7,
    height: 80,
    backgroundColor: "#f5f5f5",
    borderWidth: 1,
    borderColor: "#aaa",
    shadowColor: "#000",
    shadowOffset: { width: 2, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 2,
    elevation: 4,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 40,
  },
  mainTitle: {
    fontSize: 20,
    fontWeight: "bold",
  },
  subContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: screenWidth * 0.9,
    paddingHorizontal: 10,
  },
  subBox: {
    width: screenWidth * 0.4,
    height: 100,
    backgroundColor: "#f5f5f5",
    borderWidth: 1,
    borderColor: "#aaa",
    shadowColor: "#000",
    shadowOffset: { width: 2, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 2,
    elevation: 4,
    justifyContent: "center",
    alignItems: "center",
  },
  subBoxText: {
    fontSize: 16,
    textAlign: "center",
  },
});
