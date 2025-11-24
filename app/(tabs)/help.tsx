/**
 * @file help.tsx
 * @description Help and support screen component for the weels application.
 * Provides users with options to contact support via chat or email.
 * @version 1.0.0
 */

/**
 * @file help.tsx
 * @description Help and support screen component for the weels application.
 * Provides users with options to contact support via chat or email.
 * @version 1.0.0
 */

import Constants from "expo-constants";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  View,
  ViewStyle,
} from "react-native";
import BackButton from "../components/BackButton";
import CustomButton from "../components/custombutton";

/**
 * Theme configuration for the Help screen.
 * Contains spacing, border radius, and color definitions.
 * @type {Object}
 */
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

/**
 * Backend API configuration for the Help screen.
 * @type {Object}
 * @property {string} endpoint - The base URL for the support email API endpoint.
 */
const API_CONFIG = {
  endpoint:
    Constants.expoConfig?.extra?.apiEndpoint ||
    "https://weels-app-email-bbfdf6fdbzfjfybu.centralus-01.azurewebsites.net/api/app_email",
};

/**
 * HelpScreen Component
 *
 * Main component for the Help and Support screen.
 * Provides users with options to contact support via chat or email form.
 *
 * @component
 * @returns {JSX.Element} Rendered help and support screen
 *
 * @example
 * // Basic usage
 * <HelpScreen />
 */
export default function HelpScreen() {
  const router = useRouter();
  const [showForm, setShowForm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  /**
   * Handles the chat button press event.
   * Opens a chat interface or shows an alert based on platform.
   *
   * @function handleChatPress
   * @returns {void}
   */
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

  // Send Email via Backend API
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

  /**
   * Handles the email button press event.
   * Shows the email contact form.
   *
   * @function handleEmailPress
   * @returns {void}
   */
  const handleEmailPress = () => {
    setShowForm(true);
  };

  /**
   * Handles form submission for the support request.
   * Validates the form and sends the support email.
   *
   * @async
   * @function handleSubmit
   * @returns {Promise<void>}
   */
  const handleSubmit = async () => {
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

      // Clear form and go back to initial view
      setFormData({ name: "", email: "", message: "" });
      setShowForm(false);
    } catch (err) {
      console.error("Email error:", err);
      const errorMessage = err instanceof Error ? err.message : "Network error";
      showAlert("Error", "❌ Failed to send email: " + errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.pageTitle}>{showForm ? "EMAIL" : "SUPPORT"}</Text>
      </View>

      <View style={styles.content}>
        {!showForm ? (
          <>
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
          </>
        ) : (
          <View style={styles.formStartPosition}>
            {/* Form fields */}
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

            {/* Submit Button */}
            <View style={styles.singleButtonContainer}>
              <CustomButton
                title={isSubmitting ? "Sending..." : "Submit"}
                onPress={handleSubmit}
                icon="mail"
                style={styles.submitButton}
                disabled={!isFormValid() || isSubmitting}
              />
              {isSubmitting && (
                <ActivityIndicator
                  size="small"
                  color="#0f9336"
                  style={styles.loader}
                />
              )}
            </View>
          </View>
        )}
      </View>
    </View>
    {showForm && <BackButton text="Back" position="bottom-left" onPress={() => setShowForm(false)} />}
    </>
  );
}

/**
 * Stylesheet for the HelpScreen component.
 * @type {Object}
 */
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
    marginTop: -100,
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

  submitButton: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    backgroundColor: theme.colors.primary,
    minHeight: 50,
  } as ViewStyle,

  disabledButton: {
    backgroundColor: "#cccccc",
    opacity: 0.6,
  },

  loader: {
    marginTop: 12,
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
