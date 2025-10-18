import { useRouter } from "expo-router";
import React from "react";
import { Platform, SafeAreaView, StyleSheet, Text, View } from "react-native";
import CustomBottomNavigation from "../components/customBottomNavigation";
import CustomButton from "../components/custombutton";

export default function CarSearch() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.pageTitle}>SEARCH</Text>
      </View>

      {/* Content */}
      <View style={styles.content}>
        <Text style={styles.title}>Find Your Perfect Car</Text>
        <Text style={styles.description}>
          Search (<Text style={{ fontWeight: "bold" }}>Filter</Text> button) the
          available cars or select (
          <Text style={{ fontWeight: "bold" }}>Deals</Text> button) the cars
          that meet your requirements or are featured by weels
        </Text>
        {/* Buttons */}
        <View style={styles.buttonContainer}>
          <CustomButton
            title="Filter"
            onPress={() => router.push("/(tabs)/search")}
            icon="funnel"
            style={{ flex: 1 }}
          />
          <CustomButton
            title="Deals"
            onPress={() => router.push("/(tabs)/deals")}
            icon="car"
            style={{ flex: 1 }}
          />
        </View>
      </View>

      {/* Bottom Navigation */}
      <CustomBottomNavigation />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
    justifyContent: "flex-start",
  },
  header: {
    paddingTop: Platform.OS === "ios" ? 100 : 90,
    paddingBottom: 20,
    alignItems: "center",
  },
  pageTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#2C4EEE",
    textAlign: "center",
    marginBottom: 10,
  },
  content: {
    flex: 1,
    justifyContent: "space-evenly",
    alignItems: "center",
    paddingHorizontal: 32,
    paddingVertical: 100,
    marginBottom: 70,
    marginTop: -100, // same trick as HelpScreen to move content upward
  },
  title: {
    fontSize: 22,
    fontWeight: "600",
    color: "#1a1a1a",
    textAlign: "left",
    lineHeight: 28,
  },
  description: {
    fontSize: 16,
    color: "#4a4a4a",
    textAlign: "left",
    lineHeight: 24,
    paddingHorizontal: 20,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    maxWidth: 400,
    gap: 16,
  },
});
