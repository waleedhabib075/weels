"use client";

/**
 * @file support.web.tsx
 * @description Support page component for the weels application (web version).
 * Handles user support requests with a contact form that sends emails via a backend API.
 * @version 1.0.0
 */

import Layout from "@/components/layout";
import Constants from "expo-constants";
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

/**
 * Navigation options for the Support screen.
 * @type {Object}
 * @property {boolean} headerShown - Controls the visibility of the navigation header.
 */
export const options = {
  headerShown: false,
};

/**
 * Configuration for the backend API endpoints.
 * @type {Object}
 * @property {string} endpoint - The base URL for the email API endpoint.
 *                             Falls back to a default production URL if not configured.
 */
/**
 * Configuration for the backend API endpoints used for email and chat functionality.
 * @type {Object}
 * @property {string} endpoint - The base URL for the email API endpoint.
 *                             Falls back to a default production URL if not configured.
 * @property {string} [chatEndpoint] - The base URL for the live chat API (if applicable).
 */
const API_CONFIG = {
  endpoint:
    Constants.expoConfig?.extra?.apiEndpoint ||
    "https://weels-app-email-bbfdf6fdbzfjfybu.centralus-01.azurewebsites.net/api/app_email",
};

/**
 * Gets the screen width for responsive design.
 * @type {number}
 */
const { width: SCREEN_WIDTH } = Dimensions.get("window");

/**
 * Scales font size based on screen width for responsive typography.
 * @param {number} size - The base font size to scale.
 * @returns {number} The scaled font size.
 */
const scaleFont = (size: number): number => {
  const scale = Math.min(SCREEN_WIDTH / 375, 1.5);
  return Math.round(size * scale);
};

/**
 * Scales padding/margin values based on screen width for responsive layouts.
 * @param {number} size - The base size to scale.
 * @returns {number} The scaled size.
 */
const scalePadding = (size: number): number => {
  const scale = Math.min(SCREEN_WIDTH / 375, 2);
  return Math.round(size * scale);
};

/**
 * Support page component that renders a contact form for user support requests.
 * Handles form validation, submission, and feedback to the user.
 *
 * @component
 * @returns {JSX.Element} The rendered Support component
 */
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

  /**
   * Handles form input changes and updates the form state.
   * @param {string} name - The name of the form field being updated.
   * @param {string} value - The new value for the form field.
   */
  const handleChange = (name: string, value: string): void => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  /**
   * Validates the entire form.
   * @returns {boolean} True if all form fields are valid, false otherwise.
   */
  const isFormValid = (): boolean => {
    return (
      formData.name.trim() !== "" &&
      formData.email.trim() !== "" &&
      formData.message.trim() !== "" &&
      isValidEmail(formData.email)
    );
  };

  /**
   * Validates an email address format.
   * @param {string} email - The email address to validate.
   * @returns {boolean} True if the email is valid, false otherwise.
   */
  const isValidEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  /**
   * Gets the appropriate validation message based on the current form state.
   * @returns {string} The validation message, or an empty string if the form is valid.
   */
  const getValidationMessage = (): string => {
    if (!formData.name.trim()) return "Please enter your name";
    if (!formData.email.trim()) return "Please enter your email";
    if (!isValidEmail(formData.email))
      return "Please enter a valid email address";
    if (!formData.message.trim()) return "Please describe your issue";
    return "";
  };

  /**
   * Displays an alert dialog that works across web and mobile platforms.
   * @param {string} title - The title of the alert.
   * @param {string} message - The message to display in the alert.
   */
  const showAlert = (title: string, message: string): void => {
    if (Platform.OS === "web") {
      alert(`${title}\n\n${message}`);
    } else {
      Alert.alert(title, message);
    }
  };

  /**
   * Handles the Email button press to show the email form.
   */
  const handleEmailPress = (): void => {
    setShowForm(true);
  };

  /**
   * Sends the support request via the backend API.
   * Handles the API call, loading states, and success/error feedback.
   * @returns {Promise<void>}
   */
  const sendEmailViaBackend = async (): Promise<void> => {
    // Send the support request to the backend API
    const response = await fetch(API_CONFIG.endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        // Add any authentication headers if required
        // 'Authorization': `Bearer ${userToken}`
      },
      body: JSON.stringify({
        name: formData.name,
        email: formData.email,
        message: formData.message,
        // Include any additional metadata
        timestamp: new Date().toISOString(),
        source: "weels-web-app",
      }),
    });

    // Handle API response
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error("API Error:", {
        status: response.status,
        statusText: response.statusText,
        error: errorData,
      });
      throw new Error(errorData.message || "Failed to send message");
    }

    return response.json();
  };

  /**
   * Handles form submission for the support request.
   * Validates the form data and sends an email via the backend API.
   *
   * @async
   * @function handleSubmit
   * @param {React.FormEvent} e - The form submission event
   * @returns {Promise<void>}
   *
   * @example
   * // In JSX
   * <form onSubmit={handleSubmit}>
   *   {/* form fields *\/}
   * </form>
   *
   * @throws {Error} If the email sending fails or validation errors occur
   * @see API_CONFIG.endpoint - The API endpoint used for sending emails
   */
  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault?.();
    if (isSubmitting) return;

    // Basic validation
    if (!formData.name || !formData.email || !formData.message) {
      Alert.alert("Error", "Please fill in all required fields.");
      return;
    }

    // Email validation using a simple regex pattern
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      Alert.alert("Error", "Please enter a valid email address.");
      return;
    }

    setIsSubmitting(true);

    try {
      await sendEmailViaBackend();

      showAlert(
        "Success",
        "✅ Support request sent successfully! We'll get back to you soon."
      );

      // Reset form and show success message
      setFormData({
        name: "",
        email: "",
        message: "",
      });

      // Show success message with platform-appropriate buttons
      const alertButtons = [
        {
          text: "OK",
          onPress: () => console.log("User acknowledged the success message"),
        },
      ];

      // Add chat button only on web
      if (Platform.OS === "web") {
        alertButtons.push({
          text: "Chat Now",
          onPress: handleChatPress,
        });
      }

      Alert.alert(
        "Message Sent",
        "Thank you for contacting our support team. We'll get back to you shortly.",
        alertButtons
      );
    } catch (err) {
      console.error("Email error:", err);
      const errorMessage = err instanceof Error ? err.message : "Network error";
      showAlert("Error", "❌ Failed to send email: " + errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  /**
   * Handles the chat button press event.
   * Opens a Microsoft Teams chat window for customer support on web platforms.
   * On mobile, shows an informational alert as the chat feature is not available.
   *
   * @function handleChatPress
   * @returns {void}
   *
   * @example
   * // In JSX
   * <Button onPress={handleChatPress} title="Chat with Support" />
   */
  /**
   * Handles the chat button press event.
   * Opens a Microsoft Teams chat window for customer support on web platforms.
   * On mobile, shows an informational alert as the chat feature is not available.
   *
   * @function handleChatPress
   * @returns {void}
   *
   * @example
   * // In JSX
   * <Button onPress={handleChatPress} title="Chat with Support" />
   *
   * @remarks
   * This function checks the platform and either opens a chat window (web)
   * or shows an alert (mobile) with instructions for contacting support.
   * The chat functionality is only available on web platforms.
   */
  const handleChatPress = () => {
    // Only handle chat on web platform
    if (Platform.OS === "web") {
      const baseUrl =
        "https://customerconnect.teams.usercontent.microsoft.com/customer-service-chatbot";
      const userId = `weels-${Date.now()}`; // Generate unique user ID
      const displayName = "Customer Web User";

      // Configure chat parameters
      const params = new URLSearchParams({
        environmentId: "b91c786b-4896-eb96-9d67-d2725892a91b", // Microsoft Teams environment ID
        displayName, // User's display name in the chat
        userId, // Unique user identifier
        conversationTitle: displayName,
        context: JSON.stringify({
          source: "weels-web",
          platform: "web",
          timestamp: new Date().toISOString(),
        }),
      });

      // Construct the final chat URL with all parameters
      const chatUrl = `${baseUrl}?${params.toString()}`;

      // Configure popup window features
      const features = [
        "width=500",
        "height=700",
        "scrollbars=yes",
        "resizable=yes",
        "toolbar=no",
        "menubar=no",
        "location=no",
        "status=no",
      ].join(",");

      // Open chat in a new window with specified dimensions and features
      window.open(chatUrl, "_blank", features);
    } else {
      // Show info message for mobile users
      showAlert(
        "Info",
        "Chat feature is currently only available on web browsers. Please contact support via email for assistance."
      );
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
                  <Text style={styles.title}>How may we help you?</Text>
                  <Text style={styles.description}>
                    Our team is here to help you with any questions or issues
                    you may have.
                  </Text>

                  {/* Initial buttons */}
                  <View style={styles.buttonContainer}>
                    {/* <CustomButton
                      title="Chat"
                      onPress={handleChatPress}
                      icon="chatbubble-ellipses"
                      style={styles.supportButton}
                    /> */}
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
                      onPress={handleSubmit}
                      icon="mail"
                      style={
                        !isFormValid() || isSubmitting
                          ? { ...styles.submitButton, ...styles.disabledButton }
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
                  {/* <CustomButton
                    title="Chat"
                    onPress={handleChatPress}
                    icon="chatbubble-ellipses"
                    style={styles.supportButton}
                  /> */}
                  <CustomButton
                    title="Email"
                    onPress={() => {}} // TODO: Implement email press handler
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
                    onPress={handleSubmit}
                    icon="mail"
                    style={styles.submitButton}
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
    paddingTop: Platform.OS === "web" && SCREEN_WIDTH < 768 ? 120 : 0,
  },
  header: {
    paddingTop:
      Platform.OS === "web" && SCREEN_WIDTH < 768
        ? 20
        : Platform.OS === "ios"
          ? 120
          : 110,
    paddingBottom: 20,
    alignItems: "center",
    marginTop: Platform.OS === "web" && SCREEN_WIDTH < 768 ? 0 : 0,
  },
  pageTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#11ac3f",
    textAlign: "center",
    marginBottom: 10,
    includeFontPadding: false,
    textAlignVertical: "center",
  },
  content: {
    flex: 1,
    justifyContent: "space-evenly",
    alignItems: "center",
    paddingHorizontal: 32,
    paddingVertical: 100,
    marginBottom: 70,
    marginTop: -120,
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
    justifyContent: "center",
    width: "100%",
    maxWidth: 200,
    marginTop: 24,
  },
  supportButton: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    backgroundColor: "#11ac3f",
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
    backgroundColor: "#11ac3f",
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
