import React from "react";
import {
  StyleSheet,
  View,
  Text,
  Platform,
  SafeAreaView,
} from "react-native";
import { useRouter } from "expo-router";
import CustomBottomNavigation from "../components/customBottomNavigation";
import CustomButton from "../components/custombutton";

export default function SubscriptionsPage() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.pageTitle}>SUBSCRIBE</Text>
      </View>

      {/* Content */}
      <View style={styles.content}>
        <Text style={styles.title}>Subscribe for premium services</Text>
        <Text style={styles.description}>
        The basic features of this app are free to use. However, you may Subscribe for one or more of our premium services, and add your Account details and Payment method(s).        </Text>
        {/* Buttons */}
        <View style={styles.buttonContainer}>
  <CustomButton
    title="Subscribe"
    onPress={() => router.push("../subscriptions")}
    icon="notifications"
    style={{ width: "100%", minHeight: 45 }}
  />
  <CustomButton
    title="Account"
    onPress={() => router.push("/(tabs)/profile")}
    icon="newspaper"
    style={{ width: "100%", minHeight: 45 }}
  />
  <CustomButton
    title="Payment"
    onPress={() => router.push("/(tabs)/paymentMethods")}
    icon="card"
    style={{ width: "100%", minHeight: 45 ,}}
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
    paddingBottom: 20,

    textAlign: "center",
    marginBottom: 10,
  },
  content: {
    flex: 1,
    justifyContent: "space-evenly",
    alignItems: "center",
    paddingHorizontal: 32,
    paddingVertical: 100,
    paddingBottom: 20,

    marginBottom: 70,
    marginTop: -100, // same trick as HelpScreen to move content upward
  },
  title: {
    fontSize: 22,
    fontWeight: "600",
    color: "#1a1a1a",
    paddingBottom: 20,

    textAlign: "left",
    lineHeight: 28,
  },
  description: {
    fontSize: 16,
    color: "#4a4a4a",
    textAlign: "left",
    lineHeight: 24,
    paddingBottom: 20,

    paddingHorizontal: 20,
  },
  buttonContainer: {
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center", 
    width: "50%",
    maxWidth: 250,
    gap: 16,
  }
  
});
