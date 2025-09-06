"use client";
import Layout from "@/components/layout";
import { usePathname } from "expo-router";
import { useState } from "react";
import {
  Dimensions,
  Linking,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Footer from "../components/footer";

// Removed WebChatWidget import since we're opening chat directly

export const options = {
  headerShown: false,
};

// Get device dimensions
const { width: SCREEN_WIDTH } = Dimensions.get("window");

// Adaptive scaling functions
const scaleFont = (size: number) => {
  const scale = Math.min(SCREEN_WIDTH / 375, 1.5);
  return Math.round(size * scale);
};
const scalePadding = (size: number) => {
  const scale = Math.min(SCREEN_WIDTH / 375, 2);
  return Math.round(size * scale);
};

export default function contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const pathname = usePathname();
  const isContactPage = pathname === "/contact";

  const handleChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleEmailPress = () => {
    // Open default email client
    const email = "hello@weels.ai";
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

  const handleChatPress = () => {
    // Open chat directly without showing the widget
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

    // Open chat in popup window
    const features =
      "width=500,height=700,scrollbars=yes,resizable=yes,toolbar=no,menubar=no,location=no,status=no";
    window.open(chatUrl, "_blank", features);
  };

  const handleContactSubmit = () => {
    // Validate form fields
    if (!formData.name || !formData.email || !formData.message) {
      alert("Please fill in all fields");
      return;
    }

    // Format the email subject and body for a professional look
    const subject = encodeURIComponent("Support Request");

    // Create a professional email body with proper formatting
    const currentDate = new Date().toLocaleDateString();

    const bodyContent = `
Dear Support Team,

I am reaching out through your website support form.

Contact Information:
- Name: ${formData.name}
- Email: ${formData.email}
- Date: ${currentDate}

Message:
${formData.message}

I look forward to hearing back from you.

Best regards,
${formData.name}
    `;

    const body = encodeURIComponent(bodyContent);

    // Create the mailto link
    const mailtoLink = `mailto:m.hello@weels.ai?subject=${subject}&body=${body}`;

    // Open the email client
    window.open(mailtoLink, "_blank");

    // Clear the form fields after successful submission
    setFormData({ name: "", email: "", message: "" });

    // Show success message
    alert(
      "Email client opened with your message. Please send the email to complete your support request."
    );
  };

  // Always show web layout if in browser, regardless of screen size
  if (typeof window !== "undefined" && Platform.OS === "web") {
    return (
      <View style={styles.pageContainer}>
        <Layout>
          <View style={styles.container}>
            <View style={styles.header}>
              <Text style={styles.pageTitle}>SUPPORT</Text>
            </View>

            <View style={styles.content}>
              <Text style={styles.title}>How may we help you?</Text>
              <Text style={styles.description}>
                Our team is here to help you with any questions or issues you
                may have.
              </Text>
              <View style={styles.buttonContainer}>
                <TouchableOpacity
                  style={styles.supportButton}
                  onPress={handleChatPress}
                >
                  <Text style={styles.buttonText}>Chat</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.supportButton}
                  onPress={handleEmailPress}
                >
                  <Text style={styles.buttonText}>Email </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Layout>

        {/* Chat opens directly in popup window */}
      </View>
    );
  }

  // Mobile app layout (native app)
  return (
    <Layout>
      {/* <FooterNavigation activePage={"/contact"} /> */}
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.container}>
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
              <TouchableOpacity
                style={styles.supportButton}
                onPress={handleChatPress}
              >
                <Text style={styles.buttonText}>Chat</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.supportButton}
                onPress={handleEmailPress}
              >
                <Text style={styles.buttonText}>Email</Text>
              </TouchableOpacity>
            </View>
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
    marginBottom: 10,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 32,
    paddingVertical: 80,
    marginBottom: 70,
    marginTop: -50, // Reduced negative margin for better balance
  },
  title: {
    fontSize: 22,
    fontWeight: "600",
    color: "#1a1a1a",
    textAlign: "center",
    lineHeight: 28,
    marginBottom: 48, // Increased space below title
  },
  description: {
    fontSize: 16,
    color: "#4a4a4a",
    textAlign: "center",
    lineHeight: 24,
    paddingHorizontal: 20,
    marginBottom: 64, // Increased space below description
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    maxWidth: 400,
    gap: 24, // Increase gap between buttons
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
