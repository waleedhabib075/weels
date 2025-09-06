import { useRouter } from "expo-router";
import React from "react";
import { Linking, Platform, StyleSheet, Text, View } from "react-native";
import BackButton from "../components/BackButton";
import CustomButton from "../components/custombutton";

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
    primary: "#2C4EEE",
    secondary: "#6c757d",
  },
};

export default function HelpScreen() {
  const router = useRouter();

  const handleChatPress = () => {
    if (typeof window !== "undefined" && Platform.OS === "web") {
      const baseUrl =
        "https://customerconnect.teams.usercontent.microsoft/customer-service-chatbot";
      const userId = `weels-${Date.now()}`;
      const displayName = "Customer Web User";
      const params = new URLSearchParams({
        environmentId: "b91c786b-4896-eb96-9d67-d2725892a91b",
        displayName,
        userId,
        conversationTitle: displayName,
        context: JSON.stringify({ source: "weels-web" }),
      });
      const chatUrl = `${baseUrl}?${params.toString()}`;
      window.open(chatUrl, "_blank");
    } else {
      // Navigate to mschat screen on mobile
      router.push("/mschat");
    }
  };

  const handleEmailPress = () => {
    // Open default email client
    const email = "support@weels.ai";
    const subject = "Support Request";
    const body = "Hello Weels Support Team,\n\nI need assistance with:";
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
      <BackButton text="Back" />
      <View style={styles.header}>
        <Text style={styles.pageTitle}>SUPPORT</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>How may we help you?</Text>
        <Text style={styles.description}>
          Our team is here to help you with any questions or issues you may
          have.
        </Text>
        <View style={styles.buttonContainer}>
          <CustomButton
            title="Chat"
            onPress={handleChatPress}
            icon="chatbubble-ellipses"
            style={{ flex: 1 }}
          />
          <CustomButton
            title="Email"
            onPress={handleEmailPress}
            icon="mail"
            style={{ flex: 1 }}
          />
        </View>
      </View>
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
    marginTop: -100, // move entire content upward
  },

  title: {
    fontSize: 22,
    fontWeight: "600",
    color: "#1a1a1a",
    textAlign: "center",
    lineHeight: 28,
  },

  description: {
    fontSize: 16,
    color: "#4a4a4a",
    textAlign: "center",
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
    fontWeight: "600",
  },
});
