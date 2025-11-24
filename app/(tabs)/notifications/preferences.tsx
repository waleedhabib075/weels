// Notification Preferences Screen
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Alert,
  Platform,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from "react-native";
import {
  NotificationPreferences,
  notificationService,
} from "../../../lib/notification-service";
import CustomButton from "../../components/custombutton";

interface ToggleGroup {
  title: string;
  items: Array<{
    key: string;
    label: string;
    description?: string;
    types: string[];
  }>;
}

export default function NotificationPreferencesScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const [preferences, setPreferences] =
    useState<NotificationPreferences | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Check if coming from channel selection
  const selectedChannels = params.channels
    ? (params.channels as string).split(",")
    : [];
  const isFromChannelSelection = selectedChannels.length > 0;

  useEffect(() => {
    loadPreferences();
  }, []);

  const loadPreferences = async () => {
    try {
      const userPreferences = await notificationService.getUserPreferences();
      if (userPreferences) {
        setPreferences(userPreferences);
      } else {
        // Create default preferences based on selected channels
        const defaultPreferences: NotificationPreferences = {
          in_app_car_offers: selectedChannels.includes("in_app"),
          in_app_service_updates: selectedChannels.includes("in_app"),
          in_app_job_requests: selectedChannels.includes("in_app"),
          in_app_payments: selectedChannels.includes("in_app"),
          in_app_appointments: selectedChannels.includes("in_app"),
          in_app_system_alerts: selectedChannels.includes("in_app"),
          sms_car_offers: selectedChannels.includes("sms"),
          sms_service_updates: selectedChannels.includes("sms"),
          sms_job_requests: selectedChannels.includes("sms"),
          sms_payments: selectedChannels.includes("sms"),
          sms_appointments: selectedChannels.includes("sms"),
          sms_system_alerts: selectedChannels.includes("sms"),
          email_car_offers: selectedChannels.includes("email"),
          email_service_updates: selectedChannels.includes("email"),
          email_job_requests: selectedChannels.includes("email"),
          email_payments: selectedChannels.includes("email"),
          email_appointments: selectedChannels.includes("email"),
          email_system_alerts: selectedChannels.includes("email"),
          quiet_hours_start: "22:00:00",
          quiet_hours_end: "08:00:00",
        };

        // If no channels selected, use safe defaults (all enabled for selected channels)
        if (selectedChannels.length === 0) {
          defaultPreferences.in_app_car_offers = true;
          defaultPreferences.in_app_service_updates = true;
          defaultPreferences.in_app_job_requests = true;
          defaultPreferences.in_app_payments = true;
          defaultPreferences.in_app_appointments = true;
          defaultPreferences.in_app_system_alerts = true;
          defaultPreferences.email_car_offers = true;
          defaultPreferences.email_service_updates = true;
          defaultPreferences.email_job_requests = true;
          defaultPreferences.email_payments = true;
          defaultPreferences.email_appointments = true;
          defaultPreferences.email_system_alerts = true;
        }

        setPreferences(defaultPreferences);
      }
    } catch (error) {
      console.error("Error loading preferences:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleChange = (
    key: keyof NotificationPreferences,
    value: boolean
  ) => {
    if (preferences) {
      setPreferences({
        ...preferences,
        [key]: value,
      });
    }
  };

  const handleChannelToggle = (channel: "in_app" | "sms" | "email") => {
    if (preferences) {
      // Toggle all notifications for this channel
      const isCurrentlyEnabled = preferences[
        `${channel}_system_alerts` as keyof NotificationPreferences
      ] as boolean;
      const newValue = !isCurrentlyEnabled;

      setPreferences((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          [`${channel}_car_offers`]: newValue,
          [`${channel}_service_updates`]: newValue,
          [`${channel}_job_requests`]: newValue,
          [`${channel}_payments`]: newValue,
          [`${channel}_appointments`]: newValue,
          [`${channel}_system_alerts`]: newValue,
        } as NotificationPreferences;
      });
    }
  };

  const handleNotificationTypeToggle = (types: string[], value: boolean) => {
    if (preferences) {
      setPreferences((prev) => {
        if (!prev) return prev;
        const newPreferences = { ...prev };
        types.forEach((type) => {
          (newPreferences as any)[type] = value;
        });
        return newPreferences;
      });
    }
  };

  const handleSave = async () => {
    if (!preferences) return;

    setSaving(true);
    try {
      const success = await notificationService.updatePreferences(preferences);
      if (success) {
        Alert.alert(
          "Success",
          "Notification preferences updated successfully!"
        );
      } else {
        Alert.alert("Error", "Failed to update preferences");
      }
    } catch (error) {
      console.error("Error saving preferences:", error);
      Alert.alert("Error", "Failed to save preferences");
    } finally {
      setSaving(false);
    }
  };

  if (loading || !preferences) {
    return (
      <View style={styles.container}>
        <Text style={styles.loadingText}>Loading preferences...</Text>
      </View>
    );
  }

  // Group notifications by type instead of channel
  const notificationTypes: ToggleGroup[] = [
    {
      title: "🚗 Car Offers & Matches",
      items: [
        {
          key: "car_offers",
          label: "Get notified about new car matches and offers",
          types: ["in_app_car_offers", "sms_car_offers", "email_car_offers"],
        },
      ],
    },
    {
      title: "🔧 Service Status Updates",
      items: [
        {
          key: "service_updates",
          label: "Updates on your service requests and repair status",
          types: [
            "in_app_service_updates",
            "sms_service_updates",
            "email_service_updates",
          ],
        },
      ],
    },
    {
      title: "🔨 Job Requests",
      items: [
        {
          key: "job_requests",
          label: "Notifications for mechanics about new job requests",
          types: [
            "in_app_job_requests",
            "sms_job_requests",
            "email_job_requests",
          ],
        },
      ],
    },
    {
      title: "💳 Payment Confirmations",
      items: [
        {
          key: "payments",
          label: "Payment confirmations and receipts",
          types: ["in_app_payments", "sms_payments", "email_payments"],
        },
      ],
    },
    {
      title: "📅 Appointment Reminders",
      items: [
        {
          key: "appointments",
          label: "Reminders for your scheduled appointments",
          types: [
            "in_app_appointments",
            "sms_appointments",
            "email_appointments",
          ],
        },
      ],
    },
    {
      title: "⚠️ System Alerts",
      items: [
        {
          key: "system_alerts",
          label: "Important system updates and account notifications",
          types: [
            "in_app_system_alerts",
            "sms_system_alerts",
            "email_system_alerts",
          ],
        },
      ],
    },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>NOTIFICATIONS</Text>
        <Text style={styles.headerSubtitle}>
          Customize your notification preferences
        </Text>
        <Text style={styles.headerDescription}>
          Choose which notification types you want to receive through your
          selected methods.
        </Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {notificationTypes.map((group, groupIndex) => (
          <View key={groupIndex} style={styles.groupContainer}>
            <Text style={styles.groupTitle}>{group.title}</Text>
            <View style={styles.groupContent}>
              {group.items.map((item) => (
                <View key={item.key} style={styles.toggleItem}>
                  <View style={styles.toggleInfo}>
                    <Text style={styles.toggleLabel}>{item.label}</Text>
                    {item.description && (
                      <Text style={styles.toggleDescription}>
                        {item.description}
                      </Text>
                    )}
                  </View>
                  <Switch
                    value={
                      preferences[
                        item.types[0] as keyof NotificationPreferences
                      ] as boolean
                    }
                    onValueChange={(value) =>
                      handleNotificationTypeToggle(item.types, value)
                    }
                    trackColor={{ false: "#E0E0E0", true: "#4CAF50" }}
                    thumbColor={Platform.OS === "ios" ? "#FFFFFF" : "#FFFFFF"}
                  />
                </View>
              ))}
            </View>
          </View>
        ))}

        {/* Quiet Hours Section */}
        <View style={styles.groupContainer}>
          <Text style={styles.groupTitle}>🌙 Quiet Hours</Text>
          <View style={styles.groupContent}>
            <View style={styles.infoBox}>
              <Text style={styles.infoText}>
                Notifications will be paused during quiet hours. You can still
                receive urgent notifications.
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.buttonContainer}>
          <CustomButton
            title={saving ? "SAVING..." : "SAVE"}
            onPress={handleSave}
            disabled={saving}
            icon="checkmark-circle"
            style={{ width: "100%" }}
          />
        </View>

        <View style={styles.spacer} />
      </ScrollView>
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
    paddingBottom: 10,
    backgroundColor: "#ffffff",
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#0f9336",
    textAlign: "center",
    marginBottom: 12,
    lineHeight: 32,
  },
  headerSubtitle: {
    fontSize: 16,
    color: "#666",
    fontWeight: "700",
    lineHeight: 22,
    marginBottom: 12,
    textAlign: "left",
    alignSelf: "center",
  },
  headerDescription: {
    fontSize: 14,
    color: "#666",
    marginTop: 8,
    alignItems: "center",
    lineHeight: 20,
    alignSelf: "center",
  },
  content: {
    flex: 1,
    marginTop: 6,
    gap: 16,
    paddingBottom: 100, // Extra padding to ensure button is always visible
    alignSelf: "center",
  },
  loadingText: {
    textAlign: "center",
    marginTop: 50,
    fontSize: 16,
    color: "#666",
  },
  groupContainer: {
    marginBottom: 30,
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  groupTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1a1a1a",
    marginBottom: 15,
  },
  groupContent: {
    gap: 15,
  },
  toggleItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 8,
  },
  toggleInfo: {
    flex: 1,
    marginRight: 15,
  },
  toggleLabel: {
    fontSize: 16,
    color: "#333",
    marginBottom: 2,
  },
  toggleDescription: {
    fontSize: 14,
    color: "#666",
    lineHeight: 18,
  },
  infoBox: {
    backgroundColor: "#f0f8ff",
    padding: 15,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: "#4CAF50",
  },
  infoText: {
    fontSize: 14,
    color: "#555",
    lineHeight: 20,
  },
  buttonContainer: {
    alignItems: "center",
    width: "50%",
    maxWidth: 200,
    marginTop: 10,
    alignSelf: "center",
  },
  spacer: {
    height: 90, // Increased spacing to ensure button is always accessible
  },

  // Channel Selection Styles
  groupSubtitle: {
    fontSize: 14,
    color: "#666",
    marginBottom: 15,
  },
  channelSelectionGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },
  channelCard: {
    flex: 1,
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    borderWidth: 2,
  },
  selectedChannelCard: {
    backgroundColor: "#f0f8ff",
    borderColor: "#0f9336",
  },
  unselectedChannelCard: {
    backgroundColor: "#f8f9fa",
    borderColor: "#e0e0e0",
  },
  channelCardIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  channelCardTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1a1a1a",
    marginBottom: 4,
  },
  channelCardSubtitle: {
    fontSize: 12,
    color: "#666",
    textAlign: "center",
  },
  divider: {
    height: 1,
    backgroundColor: "#e0e0e0",
    marginVertical: 20,
  },
});
