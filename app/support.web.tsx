"use client";
import Layout from "@/components/layout";
import { usePathname } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Dimensions,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import Footer from "../components/footer";
import CustomButton from "./components/custombutton";

export const options = {
  headerShown: false,
};

// Backend API Configuration
const API_CONFIG = {
  endpoint: process.env.EXPO_PUBLIC_API_ENDPOINT || 'https://weels-app-email.azurewebsites.net/api/app_email',
};

// Get device dimensions
const { width: SCREEN_WIDTH } = Dimensions.get("window");

// Adaptive scaling
const scaleFont = (size: number) => {
  const scale = Math.min(SCREEN_WIDTH / 375, 1.5);
  return Math.round(size * scale);
};
const scalePadding = (size: number) => {
  const scale = Math.min(SCREEN_WIDTH / 375, 2);
  return Math.round(size * scale);
};

export default function Support() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [showForm, setShowForm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const pathname = usePathname();
  const isSupportPage = pathname === "/support";

  const handleChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Form validation
  const isFormValid = () => {
    return (
      formData.name.trim() !== "" &&
      formData.email.trim() !== "" &&
      formData.message.trim() !== "" &&
      isValidEmail(formData.email)
    );
  };

  const isValidEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const getValidationMessage = () => {
    if (!formData.name.trim()) return "Please enter your name";
    if (!formData.email.trim()) return "Please enter your email";
    if (!isValidEmail(formData.email))
      return "Please enter a valid email address";
    if (!formData.message.trim()) return "Please describe your issue";
    return "";
  };

  // Show alert helper for cross-platform
  const showAlert = (title: string, message: string) => {
    if (Platform.OS === "web") {
      alert(`${title}\n\n${message}`);
    } else {
      Alert.alert(title, message);
    }
  };

  // ==================
  // Send Email via Backend API
  // ==================
  const sendEmailViaBackend = async () => {
    const response = await fetch(API_CONFIG.endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: formData.name,
        email: formData.email,
        message: formData.message,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `Server Error: ${response.status}`);
    }

    return response.json();
  };

  const handleEmailPress = () => {
    setShowForm(true);
  };

  const handleSubmitPress = async () => {
    // Check form validation before proceeding
    if (!isFormValid()) {
      showAlert("Validation Error", "⚠️ " + getValidationMessage());
      return;
    }

    setIsSubmitting(true);

    try {
      await sendEmailViaBackend();
      
      showAlert(
        "Success",
        "✅ Support request sent successfully! We'll get back to you soon."
      );
      
      // Clear form but keep it visible (removed reset/hide)
      setFormData({ name: "", email: "", message: "" });
    } catch (err) {
      console.error("Email error:", err);
      const errorMessage = err instanceof Error ? err.message : "Network error";
      showAlert("Error", "❌ Failed to send email: " + errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  // ==================
  // Chat Button
  // ==================
  const handleChatPress = () => {
    if (Platform.OS === "web") {
      const baseUrl =
        "https://customerconnect.teams.usercontent.microsoft/customer-service-chatbot";
      const userId = `weels-${Date.now()}`;
      const displayName = "Customer Web User";

      const params = new URLSearchParams({
        environmentId: "b91c786b-4896-eb96-9d67-d2725892a91b",
        displayName,
        userId,
        conversationTitle: displayName,
        context: JSON.stringify({
          source: "weels-web",
          platform: "web",
          timestamp: new Date().toISOString(),
        }),
      });

      const chatUrl = `${baseUrl}?${params.toString()}`;

      const features =
        "width=500,height=700,scrollbars=yes,resizable=yes,toolbar=no,menubar=no,location=no,status=no";
      window.open(chatUrl, "_blank", features);
    } else {
      showAlert("Info", "Chat feature not available on mobile yet");
    }
  };

  // ==================
  // Layouts
  // ==================
  if (Platform.OS === "web") {
    return (
      <View style={styles.pageContainer}>
        <Layout>
          <View style={styles.container}>
            {!showForm && (
              <View style={styles.header}>
                <Text style={styles.pageTitle}>SUPPORT</Text>
              </View>
            )}

            {showForm && (
              <View style={styles.header}>
                <Text style={styles.pageTitle}>EMAIL</Text>
              </View>
            )}

            <View style={styles.content}>
              {!showForm ? (
                <>
                  <View style={styles.titleContainer}>
                    <Text style={styles.title}>How may we help you?</Text>
                    <Text style={styles.description}>
                      Our team is here to help you with any questions or issues
                      you may have.
                    </Text>
                  </View>

                  {/* Initial buttons */}
                  <View style={styles.buttonContainer}>
                    <CustomButton
                      title="Chat"
                      onPress={handleChatPress}
                      icon="chatbubble-ellipses"
                      style={styles.supportButton}
                    />
                    <CustomButton
                      title="Email"
                      onPress={handleEmailPress}
                      icon="mail"
                      style={styles.supportButton}
                    />
                  </View>
                </>
              ) : (
                <View style={styles.formStartPosition}>
                  {/* Form fields starting from the same position as title */}
                  <View style={styles.formContainer}>
                    <TextInput
                      style={styles.input}
                      placeholder="Your Name"
                      value={formData.name}
                      onChangeText={(text) => handleChange("name", text)}
                      placeholderTextColor="#666"
                      editable={!isSubmitting}
                    />
                    <TextInput
                      style={styles.input}
                      placeholder="Your Email"
                      value={formData.email}
                      onChangeText={(text) => handleChange("email", text)}
                      keyboardType="email-address"
                      autoCapitalize="none"
                      placeholderTextColor="#666"
                      editable={!isSubmitting}
                    />
                    <TextInput
                      style={[styles.input, styles.messageInput]}
                      placeholder="Describe your issue or question..."
                      value={formData.message}
                      onChangeText={(text) => handleChange("message", text)}
                      multiline
                      numberOfLines={4}
                      textAlignVertical="top"
                      placeholderTextColor="#666"
                      editable={!isSubmitting}
                    />
                  </View>

                  {/* Validation Message */}
                  {!isFormValid() &&
                    (formData.name !== "" ||
                      formData.email !== "" ||
                      formData.message !== "") && (
                      <View style={styles.validationContainer}>
                        <Text style={styles.validationText}>
                          ⚠️ {getValidationMessage()}
                        </Text>
                      </View>
                    )}

                  {/* Single Submit Button */}
                  <View style={styles.singleButtonContainer}>
                    <CustomButton
                      title={isSubmitting ? "Sending..." : "Submit"}
                      onPress={handleSubmitPress}
                      icon="mail"
                      style={
                        !isFormValid() || isSubmitting
                          ? [styles.submitButton, styles.disabledButton]
                          : styles.submitButton
                      }
                      disabled={!isFormValid() || isSubmitting}
                    />
                    {isSubmitting && (
                      <ActivityIndicator
                        size="small"
                        color="#2C4EEE"
                        style={styles.loader}
                      />
                    )}
                  </View>
                </View>
              )}
            </View>
          </View>
        </Layout>
      </View>
    );
  }

  // Mobile app layout
  return (
    <Layout>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.container}>
          {!showForm && (
            <View style={styles.header}>
              <Text style={styles.pageTitle}>SUPPORT</Text>
            </View>
          )}

          {showForm && (
            <View style={styles.header}>
              <Text style={styles.pageTitle}>EMAIL</Text>
            </View>
          )}

          <View style={styles.content}>
            {!showForm ? (
              <>
                <Text style={styles.title}>How may we help you?</Text>
                <Text style={styles.description}>
                  Our team is here to help you with any questions or issues you
                  may have.
                </Text>

                {/* Initial buttons */}
                <View style={styles.buttonContainer}>
                  <CustomButton
                    title="Chat"
                    onPress={handleChatPress}
                    icon="chatbubble-ellipses"
                    style={styles.supportButton}
                  />
                  <CustomButton
                    title="Email"
                    onPress={handleEmailPress}
                    icon="mail"
                    style={styles.supportButton}
                  />
                </View>
              </>
            ) : (
              <View style={styles.formStartPosition}>
                {/* Form fields starting from the same position as title */}
                <View style={styles.formContainer}>
                  <TextInput
                    style={styles.input}
                    placeholder="Your Name"
                    value={formData.name}
                    onChangeText={(text) => handleChange("name", text)}
                    placeholderTextColor="#666"
                    editable={!isSubmitting}
                  />
                  <TextInput
                    style={styles.input}
                    placeholder="Your Email"
                    value={formData.email}
                    onChangeText={(text) => handleChange("email", text)}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    placeholderTextColor="#666"
                    editable={!isSubmitting}
                  />
                  <TextInput
                    style={[styles.input, styles.messageInput]}
                    placeholder="Describe your issue or question..."
                    value={formData.message}
                    onChangeText={(text) => handleChange("message", text)}
                    multiline
                    numberOfLines={4}
                    textAlignVertical="top"
                    placeholderTextColor="#666"
                    editable={!isSubmitting}
                  />
                </View>

                {/* Validation Message */}
                {!isFormValid() &&
                  (formData.name !== "" ||
                    formData.email !== "" ||
                    formData.message !== "") && (
                    <View style={styles.validationContainer}>
                      <Text style={styles.validationText}>
                        ⚠️ {getValidationMessage()}
                      </Text>
                    </View>
                  )}

                {/* Single Submit Button */}
                <View style={styles.singleButtonContainer}>
                  <CustomButton
                    title={isSubmitting ? "Sending..." : "Submit"}
                    onPress={handleSubmitPress}
                    icon="mail"
                    style={
                      !isFormValid() || isSubmitting
                        ? [styles.submitButton, styles.disabledButton]
                        : styles.submitButton
                    }
                    disabled={!isFormValid() || isSubmitting}
                  />
                  {isSubmitting && (
                    <ActivityIndicator
                      size="small"
                      color="#2C4EEE"
                      style={styles.loader}
                    />
                  )}
                </View>
              </View>
            )}
          </View>
        </View>
      </ScrollView>
      <Footer />
    </Layout>
  );
}

const styles = StyleSheet.create({
  pageContainer: {
    flex: 1,
    position: "relative",
  },
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
    justifyContent: "flex-start",
  },
  header: {
    paddingTop: Platform.OS === "ios" ? 120 : 110,
    paddingBottom: 32,
    alignItems: "center",
  },
  pageTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#2C4EEE",
    textAlign: "center",
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 32,
    paddingVertical: 40,
    marginBottom: 70,
    marginTop: 40,
  },
  titleContainer: {
    marginBottom: 60,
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
    marginBottom: 24,
  },
  formStartPosition: {
    width: "100%",
    alignItems: "center",
  },
  formContainer: {
    width: "100%",
    maxWidth: 500,
    top: -64,
    paddingHorizontal: Platform.OS === "web" ? 0 : 16,
  },
  input: {
    borderWidth: 2,
    borderColor: "#333",
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    backgroundColor: "#fff",
    marginBottom: 24,
    color: "#333",
    ...(Platform.OS === "web" && {
      outlineStyle: "none" as any,
    }),
  },
  messageInput: {
    height: 120,
    paddingTop: 12,
  },
  singleButtonContainer: {
    alignItems: "center",
    width: "100%",
    maxWidth: 200,
    top: -34,
  },
  validationContainer: {
    marginBottom: 24,
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: "#fff3cd",
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "#ffeaa7",
    maxWidth: 500,
    width: "100%",
  },
  validationText: {
    color: "#856404",
    fontSize: 14,
    textAlign: "center",
    fontWeight: "500",
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    maxWidth: 400,
    gap: 24,
    marginTop: 24,
  },
  supportButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    backgroundColor: "#2C4EEE",
    minWidth: 120,
    minHeight: 48,
  },
  submitButton: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    backgroundColor: "#2C4EEE",
    minHeight: 48,
  },
  disabledButton: {
    backgroundColor: "#cccccc",
    opacity: 0.6,
  },
  loader: {
    marginTop: 12,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 16,
    paddingTop: 20,
  },
});