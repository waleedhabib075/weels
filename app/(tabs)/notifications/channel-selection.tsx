// Initial Channel Selection Screen
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import CustomButton from "../../components/custombutton";

interface SelectedChannels {
  in_app: boolean;
  sms: boolean;
  email: boolean;
}

export default function ChannelSelectionScreen() {
  const router = useRouter();
  const [selectedChannels, setSelectedChannels] = useState<SelectedChannels>({
    in_app: false,
    sms: false,
    email: false,
  });

  const handleChannelToggle = (channel: keyof SelectedChannels) => {
    setSelectedChannels((prev) => ({
      ...prev,
      [channel]: !prev[channel],
    }));
  };

  const handleContinue = () => {
    // Check if at least one channel is selected
    if (
      !selectedChannels.in_app &&
      !selectedChannels.sms &&
      !selectedChannels.email
    ) {
      Alert.alert(
        "No Channels Selected",
        "Please select at least one notification method to continue.",
        [{ text: "OK", style: "default" }]
      );
      return;
    }

    // Navigate to detailed preferences with pre-selected channels
    const channelParams = [];
    if (selectedChannels.in_app) channelParams.push("in_app");
    if (selectedChannels.sms) channelParams.push("sms");
    if (selectedChannels.email) channelParams.push("email");

    const queryString = channelParams.join(",");
    router.push(`/(tabs)/notifications/preferences?channels=${queryString}`);
  };

  const channelOptions = [
    {
      key: "in_app" as const,
      title: "📱 In-App Notifications",
      description: "Receive notifications while using the app",
      icon: "📱",
    },
    {
      key: "sms" as const,
      title: "💬 SMS Notifications",
      description: "Get text messages for important updates",
      icon: "💬",
    },
    {
      key: "email" as const,
      title: "📧 Email Notifications",
      description: "Receive detailed updates via email",
      icon: "📧",
    },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>NOTIFICATION TYPES</Text>
        <Text style={styles.headerSubtitle}>
          How would you like to receive notifications?
        </Text>
        <Text style={styles.headerDescription}>
          Select all the Appointment Reminders methods you'd like to use. You
          can change these settings anytime.
        </Text>
      </View>

      <View style={styles.content}>
        {channelOptions.map((option) => (
          <TouchableOpacity
            key={option.key}
            style={[
              styles.channelCard,
              selectedChannels[option.key] && styles.selectedChannelCard,
            ]}
            onPress={() => handleChannelToggle(option.key)}
            activeOpacity={0.7}
          >
            <View style={styles.channelContent}>
              <View style={styles.channelInfo}>
                <Text style={styles.channelIcon}>{option.icon}</Text>
                <View style={styles.channelText}>
                  <Text style={styles.channelTitle}>{option.title}</Text>
                  <Text style={styles.channelDescription}>
                    {option.description}
                  </Text>
                </View>
              </View>

              <View style={styles.checkboxContainer}>
                <View
                  style={[
                    styles.checkbox,
                    selectedChannels[option.key] && styles.checkedCheckbox,
                  ]}
                >
                  {selectedChannels[option.key] && (
                    <Text style={styles.checkmark}>✓</Text>
                  )}
                </View>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.buttonContainer}>
        <CustomButton
          title="NOTICES"
          onPress={handleContinue}
          icon="notifications"
          style={{ width: "100%", marginBottom: 12 }}
        />

        <TouchableOpacity
          style={styles.skipButton}
          onPress={() => router.back()}
        >
          <Text style={styles.skipButtonText}>Skip for Now</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
    paddingTop: Platform.OS === "ios" ? 60 : 40,
  },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 20,
    backgroundColor: "#ffffff",
    borderBottomWidth: 1,
    alignSelf: "center",
    borderBottomColor: "#e0e0e0",
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#0f9336",
    textAlign: "center",
    marginBottom: 12,
    lineHeight: 32,
  },
  headerSubtitle: {
    fontSize: 16,
    color: "#666",
    lineHeight: 22,
    fontWeight: "700",
    marginBottom: 12,
    textAlign: "left",
    alignSelf: "center",
  },
  headerDescription: {
    fontSize: 14,
    color: "#666",
    lineHeight: 20,
  },
  content: {
    flex: 1,
    padding: 20,
    gap: 16,
  },
  channelCard: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 20,
    borderWidth: 2,
    borderColor: "#e0e0e0",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  selectedChannelCard: {
    borderColor: "#0f9336",
    backgroundColor: "#f0f8ff",
  },
  channelContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  channelInfo: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    gap: 16,
  },
  channelIcon: {
    fontSize: 24,
  },
  channelText: {
    flex: 1,
  },
  channelTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1a1a1a",
    marginBottom: 4,
  },
  channelDescription: {
    fontSize: 14,
    color: "#666",
    lineHeight: 18,
  },
  checkboxContainer: {
    marginLeft: 16,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#e0e0e0",
    backgroundColor: "#ffffff",
    alignItems: "center",
    justifyContent: "center",
  },
  checkedCheckbox: {
    borderColor: "#0f9336",
    backgroundColor: "#0f9336",
  },
  checkmark: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "bold",
  },
  buttonContainer: {
    alignItems: "center",
    width: "50%",
    maxWidth: 200,
    alignSelf: "center",
    bottom: 100,
  },
  skipButton: {
    paddingVertical: 12,
    paddingHorizontal: 24,
  },
  skipButtonText: {
    fontSize: 16,
    color: "#666",
    fontWeight: "500",
  },
});
