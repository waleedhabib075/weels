import BackButton from "@/app/components/BackButton";
import { useRouter } from "expo-router";
import React from "react";
import { Linking, Platform, StyleSheet, Text, View } from "react-native";
import CustomButton from "../../components/custombutton";

const theme = {
  spacing: {
    sm: 8,
    md: 16,
    lg: 24,
    screenPadding: 20,
  },
  borderRadius: {
    sm: 4,
    md: 8,
    lg: 12,
  },
  colors: {
    primary: "#0f9336",
    secondary: "#6c757d",
  },
};

export default function searchdeal() {
  const router = useRouter();
  const handleEmailPress = () => {
    // Open default email client
    const email = "support@weels.ai";
    const subject = "Support Request";
    const body = "Hello weels Support Team,\n\nI need assistance with:";
    const mailtoUrl = `mailto:${email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    // For web
    if (typeof window !== "undefined" && Platform.OS === "web") {
      window.open(mailtoUrl, "_blank");
    } else {
      // For React Native
      Linking.openURL(mailtoUrl);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.pageTitle}>DEALS</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>
          Deals from Your Search or Offered by weels to All Customers
        </Text>
        <Text style={styles.description}>
          Click on a button to see the Deals
        </Text>
        <View style={styles.buttonContainer}>
          <CustomButton
            title="Your Deals"
            onPress={() => {
              router.push("/deals/resultdeals");
            }}
            icon="car-sport"
            style={{ flex: 1 }}
          />
          <CustomButton
            title="weels Deals"
            onPress={() => {
              router.push("/deals/weelsdeal");
            }}
            icon="add-circle"
            style={{ flex: 1 }}
          />
        </View>
      </View>
      <BackButton
        text="Back"
        position="bottom-left"
        onPress={() => router.push("/(tabs)/deals/dealmenu")}
      />
    </View>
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
    color: "#0f9336",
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
    marginTop: -100, // move entire content upward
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

  supportButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.screenPadding,
    borderRadius: theme.borderRadius.md,
    backgroundColor: theme.colors.primary,
    minWidth: 120,
  },

  buttonIcon: {
    marginRight: 8,
  },

  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
    textTransform: "uppercase",
  },
});
