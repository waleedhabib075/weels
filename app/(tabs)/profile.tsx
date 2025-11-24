import { Ionicons } from "@expo/vector-icons";
import * as Location from "expo-location";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Alert,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import {
  NotificationPreferences,
  notificationService,
} from "../../lib/notification-service";
import BackButton from "../components/BackButton";
import CustomButton from "../components/custombutton";

export default function EditProfileScreen() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [addressLine1, setAddressLine1] = useState("");
  const [addressLine2, setAddressLine2] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [country, setCountry] = useState("");
  const [zipCode, setZipCode] = useState("");
  const [isLoadingLocation, setIsLoadingLocation] = useState(false);
  const [showBackButton, setShowBackButton] = useState(false);
  const [notificationPreferences, setNotificationPreferences] =
    useState<NotificationPreferences | null>(null);
  const [loadingPreferences, setLoadingPreferences] = useState(true);

  const router = useRouter();

  const handleUpdateProfile = () => {
    // Handle profile update logic here
    console.log("Updating profile...");
  };

  // Auto-detect location and load notification preferences on component mount
  useEffect(() => {
    detectCurrentLocation();
    loadNotificationPreferences();
  }, []);

  const loadNotificationPreferences = async () => {
    try {
      const preferences = await notificationService.getUserPreferences();
      setNotificationPreferences(preferences);
    } catch (error) {
      console.error("Error loading notification preferences:", error);
    } finally {
      setLoadingPreferences(false);
    }
  };

  const detectCurrentLocation = async () => {
    try {
      // Request location permissions
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        Alert.alert(
          "Permission denied",
          "Location permission is required to auto-fill your address."
        );
        return;
      }

      // Get current position
      const location = await Location.getCurrentPositionAsync({});
      const { latitude, longitude } = location.coords;

      // Reverse geocoding to get address details
      const reverseGeocode = await Location.reverseGeocodeAsync({
        latitude,
        longitude,
      });

      if (reverseGeocode.length > 0) {
        const address = reverseGeocode[0];
        setCity(address.city || "");
        setState(address.region || "");
        setCountry(address.country || "US");
        setZipCode(address.postalCode || "");

        // If zip code is still empty, try to get it from the formatted address
        if (!address.postalCode && address.formattedAddress) {
          const zipMatch = address.formattedAddress.match(/\b\d{5}(-\d{4})?\b/);
          if (zipMatch) {
            setZipCode(zipMatch[0]);
          }
        }
      }
    } catch (error) {
      console.error("Error detecting location:", error);
      Alert.alert(
        "Location Error",
        "Unable to detect your current location. Please enter your address manually."
      );
    }
  };

  const fetchLocationFromZip = async (zipCode: string) => {
    if (zipCode.length < 5) return;

    setIsLoadingLocation(true);
    try {
      const response = await fetch(
        `https://api.zipcodestack.com/v1/lookup?codes=${zipCode}&country=us`
      );
      const data = await response.json();

      if (
        data.results &&
        data.results[zipCode] &&
        data.results[zipCode].length > 0
      ) {
        const location = data.results[zipCode][0];
        setCity(location.city || "");
        setState(location.state || "");
        setCountry(location.country_code || "US");
      }
    } catch (error) {
      console.error("Error fetching location:", error);
    } finally {
      setIsLoadingLocation(false);
    }
  };

  const handleZipCodeChange = (text: string) => {
    setZipCode(text);
    if (text.length === 5) {
      fetchLocationFromZip(text);
    }
  };

  const handleScroll = (event: any) => {
    const { contentOffset, contentSize, layoutMeasurement } = event.nativeEvent;
    const isAtBottom =
      contentOffset.y + layoutMeasurement.height >= contentSize.height - 50;
    setShowBackButton(isAtBottom);
  };

  return (
    <View style={styles.container}>
      <View style={styles.stickyHeader}>
        <View style={styles.header}>
          <Text style={styles.pageTitle}>ACCOUNT</Text>
        </View>
        <View style={styles.stickyContent}>
          <Text style={styles.title}>Provide your Details</Text>
          <Text style={styles.description}>
            Keep your information up to date for the best experience.
          </Text>
        </View>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
      >
        <View style={styles.content}>
          <View style={styles.formContainer}>
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Username</Text>
              <TextInput
                style={styles.input}
                value={username}
                onChangeText={setUsername}
                placeholder="Username"
                placeholderTextColor="#999"
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Email Id</Text>
              <TextInput
                style={styles.input}
                value={email}
                onChangeText={setEmail}
                placeholder="Email"
                keyboardType="email-address"
                autoCapitalize="none"
                placeholderTextColor="#999"
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Phone Number</Text>
              <TextInput
                style={styles.input}
                value={phone}
                onChangeText={setPhone}
                placeholder="Phone Number"
                keyboardType="phone-pad"
                placeholderTextColor="#999"
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Password</Text>
              <TextInput
                style={styles.input}
                value={password}
                onChangeText={setPassword}
                placeholder="Password"
                secureTextEntry
                placeholderTextColor="#999"
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Address line 1</Text>
              <TextInput
                style={styles.input}
                value={addressLine1}
                onChangeText={setAddressLine1}
                placeholder="Address line 1"
                keyboardType="default"
                autoCapitalize="none"
                placeholderTextColor="#999"
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Address line 2</Text>
              <TextInput
                style={styles.input}
                value={addressLine2}
                onChangeText={setAddressLine2}
                placeholder="Address line 2"
                keyboardType="default"
                autoCapitalize="none"
                placeholderTextColor="#999"
              />
            </View>

            <View style={styles.rowContainer}>
              <View style={[styles.inputContainer, styles.halfWidth]}>
                <Text style={styles.label}>City</Text>
                <TextInput
                  style={styles.input}
                  value={city}
                  onChangeText={setCity}
                  placeholder="City"
                  keyboardType="default"
                  autoCapitalize="none"
                  placeholderTextColor="#999"
                />
              </View>

              <View style={[styles.inputContainer, styles.halfWidth]}>
                <Text style={styles.label}>State</Text>
                <TextInput
                  style={styles.input}
                  value={state}
                  onChangeText={setState}
                  placeholder="State"
                  keyboardType="default"
                  autoCapitalize="none"
                  placeholderTextColor="#999"
                />
              </View>
            </View>

            <View style={styles.rowContainer}>
              <View style={[styles.inputContainer, styles.halfWidth]}>
                <Text style={styles.label}>Country</Text>
                <TextInput
                  style={styles.input}
                  value={country}
                  onChangeText={setCountry}
                  placeholder="Country"
                  keyboardType="default"
                  autoCapitalize="none"
                  placeholderTextColor="#999"
                />
              </View>

              <View style={[styles.inputContainer, styles.halfWidth]}>
                <Text style={styles.label}>Zip Code</Text>
                <TextInput
                  style={styles.input}
                  value={zipCode}
                  onChangeText={handleZipCodeChange}
                  placeholder="Zip Code"
                  keyboardType="numeric"
                  autoCapitalize="none"
                  placeholderTextColor="#999"
                  maxLength={5}
                />
              </View>
            </View>
          </View>

          {/* Notification Preferences Section */}
          <View style={styles.notificationSection}>
            <Text style={styles.sectionTitle}>🔔 Notification Preferences</Text>
            <Text style={styles.sectionDescription}>
              Choose how you want to receive notifications
            </Text>

            <View style={styles.notificationCard}>
              <View style={styles.notificationSummary}>
                <View style={styles.notificationChannels}>
                  <View style={styles.channelItem}>
                    <Text style={styles.channelLabel}>📱 In-App</Text>
                    <View
                      style={[
                        styles.statusDot,
                        notificationPreferences?.in_app_system_alerts
                          ? styles.enabledDot
                          : styles.disabledDot,
                      ]}
                    />
                  </View>
                  <View style={styles.channelItem}>
                    <Text style={styles.channelLabel}>💬 SMS</Text>
                    <View
                      style={[
                        styles.statusDot,
                        notificationPreferences?.sms_system_alerts
                          ? styles.enabledDot
                          : styles.disabledDot,
                      ]}
                    />
                  </View>
                  <View style={styles.channelItem}>
                    <Text style={styles.channelLabel}>📧 Email</Text>
                    <View
                      style={[
                        styles.statusDot,
                        notificationPreferences?.email_system_alerts
                          ? styles.enabledDot
                          : styles.disabledDot,
                      ]}
                    />
                  </View>
                </View>

                <TouchableOpacity
                  style={styles.manageButton}
                  onPress={() =>
                    router.push("/(tabs)/notifications/channel-selection")
                  }
                >
                  <View style={styles.buttonContent}>
                    <Ionicons
                      name="notifications-outline"
                      size={20}
                      color="#fff"
                      style={styles.buttonIcon}
                    />
                    <Text style={styles.manageButtonText}>
                      {loadingPreferences ? "Loading..." : "NOTICES"}
                    </Text>
                  </View>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          <View style={styles.buttonContainer}>
            <CustomButton
              title="Update"
              onPress={handleUpdateProfile}
              icon="checkmark-circle"
              style={{ width: "60%" }}
            />
          </View>
        </View>
      </ScrollView>

      {showBackButton && (
        <BackButton
          text="Back"
          position="bottom-left"
          style={{ bottom: 150 }}
          onPress={() => {
            router.replace("/(tabs)/subscriptionspage");
          }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
    justifyContent: "flex-start",
    top: 30,
  },

  stickyHeader: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    backgroundColor: "#f8f9fa",
    paddingTop: Platform.OS === "ios" ? 40 : 30,
    paddingBottom: 0,
  },

  header: {
    paddingTop: Platform.OS === "ios" ? 0 : 0,
    paddingBottom: 0,
    alignItems: "center",
  },

  pageTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#0f9336",
    textAlign: "center",
    marginBottom: 10,
  },

  stickyContent: {
    paddingHorizontal: 32,
    paddingTop: 5,
    // paddingVertical: 5,
    alignItems: "center",
  },

  scrollView: {
    flex: 1,
    marginTop: Platform.OS === "ios" ? 160 : 140,
  },
  scrollContent: {
    paddingTop: 20,
    paddingBottom: 140,
  },
  content: {
    justifyContent: "flex-start",
    alignItems: "center",
    paddingHorizontal: 32,
    paddingVertical: 5,
    marginTop: 34,
  },

  title: {
    fontSize: 22,
    fontWeight: "600",
    color: "#1a1a1a",
    textAlign: "left",
    lineHeight: 28,
    marginTop: 0,
    marginBottom: 20,
  },

  description: {
    fontSize: 16,
    color: "#4a4a4a",
    textAlign: "left",
    lineHeight: 24,
    paddingHorizontal: 0,
    marginBottom: 20,
  },

  formContainer: {
    width: "100%",
    marginBottom: 30,
  },

  inputContainer: {
    marginBottom: 20,
  },

  label: {
    fontSize: 14,
    fontWeight: "500",
    color: "#666",
    marginBottom: 8,
  },

  input: {
    width: "100%",
    height: 50,
    borderRadius: 8,
    paddingHorizontal: 16,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#e0e0e0",
    fontSize: 16,
    color: "#1a1a1a",
  },

  rowContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },

  halfWidth: {
    flex: 1,
  },

  buttonContainer: {
    width: "100%",
    maxWidth: 200,
    marginTop: 10,
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "center",
  },

  // Notification Preferences Styles
  notificationSection: {
    width: "100%",
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#1a1a1a",
    marginBottom: 8,
  },
  sectionDescription: {
    fontSize: 14,
    color: "#666",
    marginBottom: 20,
    lineHeight: 20,
  },
  notificationCard: {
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
  notificationSummary: {
    gap: 16,
  },
  notificationChannels: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  channelItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  channelLabel: {
    fontSize: 14,
    fontWeight: "500",
    color: "#333",
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  enabledDot: {
    backgroundColor: "#4CAF50",
  },
  disabledDot: {
    backgroundColor: "#E0E0E0",
  },
  manageButton: {
    backgroundColor: "#0f9336",
    borderRadius: 8,
    width: "50%",
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: "center",
    alignSelf: "center",
    borderWidth: 1,

    borderColor: "#fff",
  },
  manageButtonText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#fff",
    textAlign: "center",
  },
  buttonContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  buttonIcon: {
    marginRight: 4,
  },
});
