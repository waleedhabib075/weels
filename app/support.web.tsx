"use client";
import Layout from "@/components/layout";
import { usePathname } from "expo-router";
import { useEffect, useState } from "react";
import {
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

// ==================
// Import MSAL per platform
// ==================
let msalClient: any = null;
let msalInitialized = false;

const initializeMSAL = async () => {
  if (msalInitialized) return;

  if (Platform.OS === "web") {
    // Determine redirect URI based on environment
    const getRedirectUri = () => {
      if (typeof window !== "undefined") {
        const { hostname, protocol, port } = window.location;

        // Development
        if (hostname === "localhost" || hostname === "127.0.0.1") {
          return `${protocol}//${hostname}:${port}`;
        }

        // Production - use the current origin
        return `${protocol}//${hostname}`;
      }

      // Fallback
      return "http://localhost:8081";
    };

    // Web: use msal-browser
    const { PublicClientApplication } = require("@azure/msal-browser");
    msalClient = new PublicClientApplication({
      auth: {
        clientId: "dd8a3171-2c00-4634-a456-31f97fe75b1d",
        authority:
          "https://login.microsoftonline.com/92b22203-ef86-4ce0-8bb6-1b42b4f9966f",
        redirectUri: getRedirectUri(), // ✅ Dynamic redirect URI
      },
      cache: {
        cacheLocation: "localStorage",
        storeAuthStateInCookie: true,
      },
    });

    console.log("MSAL Redirect URI:", getRedirectUri()); // Debug log

    // Initialize the client for web
    await msalClient.initialize();
  } else {
    // Mobile: use react-native-msal - NOTE: Different import pattern
    const { MSALClient } = require("react-native-msal");
    msalClient = new MSALClient({
      clientId: "dd8a3171-2c00-4634-a456-31f97fe75b1d",
      // Add authority for mobile as well if needed
      authority:
        "https://login.microsoftonline.com/92b22203-ef86-4ce0-8bb6-1b42b4f9966f",
    });
  }

  msalInitialized = true;
};

export const options = {
  headerShown: false,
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

  const pathname = usePathname();
  const isSupportPage = pathname === "/support";

  // Initialize MSAL when component mounts
  useEffect(() => {
    initializeMSAL().catch(console.error);
  }, []);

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

  // ==================
  // Microsoft Graph Email
  // ==================
  const handleEmailPress = () => {
    setShowForm(true);
  };

  const handleSubmitPress = async () => {
    // Check form validation before proceeding
    if (!isFormValid()) {
      alert("⚠️ " + getValidationMessage());
      return;
    }

    try {
      // Ensure MSAL is initialized (should already be done in useEffect)
      if (!msalInitialized) {
        await initializeMSAL();
      }

      let token: string | null = null;

      if (Platform.OS === "web") {
        // Web login
        const result = await msalClient.loginPopup({
          scopes: ["User.Read", "Mail.Send"],
        });
        token = result.accessToken;
      } else {
        // Mobile login - different method signature
        const result = await msalClient.acquireToken({
          scopes: ["User.Read", "Mail.Send"],
        });
        token = result.accessToken;
      }

      if (!token) throw new Error("No access token");

      // Email body - sending from user's email to hello@weels.ai
      const emailPayload = {
        message: {
          subject: `Support Request from ${formData.name}`,
          body: {
            contentType: "HTML",
            content: `
              <h3>New Support Request</h3>
              <p><b>Name:</b> ${formData.name}</p>
              <p><b>Email:</b> ${formData.email}</p>
              <p><b>Message:</b></p>
              <p>${formData.message.replace(/\n/g, "<br>")}</p>
              <hr>
              <p><small>Submitted on: ${new Date().toLocaleString()}</small></p>
            `,
          },
          toRecipients: [
            {
              emailAddress: {
                address: "hello@weels.ai",
              },
            },
          ],
          replyTo: [
            {
              emailAddress: {
                address: formData.email,
                name: formData.name,
              },
            },
          ],
        },
        saveToSentItems: true,
      };

      // Send via Microsoft Graph
      const response = await fetch(
        "https://graph.microsoft.com/v1.0/me/sendMail",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify(emailPayload),
        }
      );

      if (response.ok) {
        alert(
          "✅ Support request sent successfully! We'll get back to you soon."
        );
        setFormData({ name: "", email: "", message: "" });
        setShowForm(false);
      } else {
        const error = await response.text();
        alert("❌ Failed to send support request: " + error);
      }
    } catch (err: any) {
      console.error(err);
      alert("❌ Sign in or email failed: " + err.message);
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
      // For mobile, you might want to handle differently
      alert("Chat feature not available on mobile yet");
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
                    />
                    <TextInput
                      style={styles.input}
                      placeholder="Your Email"
                      value={formData.email}
                      onChangeText={(text) => handleChange("email", text)}
                      keyboardType="email-address"
                      autoCapitalize="none"
                      placeholderTextColor="#666"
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
                      title="Submit"
                      onPress={handleSubmitPress}
                      icon="mail"
                      style={
                        !isFormValid()
                          ? [styles.submitButton, styles.disabledButton]
                          : styles.submitButton
                      }
                      disabled={!isFormValid()}
                    />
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
                  />
                  <TextInput
                    style={styles.input}
                    placeholder="Your Email"
                    value={formData.email}
                    onChangeText={(text) => handleChange("email", text)}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    placeholderTextColor="#666"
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
                  />
                </View>

                {/* Validation Message */}
                {!isFormValid() &&
                  (formData.name !== "" ||
                    formData.email !== "" ||
                    formData.message !== "") && (
                    <View style={styles.validationContainer}>
                      <Text style={styles.validationText}>
                        {getValidationMessage()}
                      </Text>
                    </View>
                  )}

                {/* Single Submit Button */}
                <View style={styles.singleButtonContainer}>
                  <CustomButton
                    title="Submit"
                    onPress={handleSubmitPress}
                    icon="mail"
                    style={
                      !isFormValid()
                        ? [styles.submitButton, styles.disabledButton]
                        : styles.submitButton
                    }
                    disabled={!isFormValid()}
                  />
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
  emailFormLayout: {
    // Removed - no longer needed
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
    // This will make the form start from the same vertical position as the title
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
      outlineStyle: "none",
      // Remove default web input styling
    }),
  },
  messageInput: {
    height: 120,
    paddingTop: 12,
  },
  formTitle: {
    // Removed - no longer needed since title is now in header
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
  submitContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    maxWidth: 400,
    gap: 16,
    // marginTop: 8,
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
  backButton: {
    flex: 0.4,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    backgroundColor: "#2C4EEE",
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
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 16,
    paddingTop: 20,
  },
});
