"use client";
import Layout from "@/components/layout";
import { useState } from "react";
import {
  Dimensions,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Footer from "../components/footer"; // Import Footer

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

  const handleChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleContactSubmit = () => {
    // Validate form fields
    if (!formData.name || !formData.email || !formData.message) {
      alert("Please fill in all fields");
      return;
    }

    // Format the email subject and body for a professional look
    const subject = encodeURIComponent("Contact Form Inquiry");

    // Create a professional email body with proper formatting
    const currentDate = new Date().toLocaleDateString();

    const bodyContent = `
Dear Team,

I am reaching out through your website contact form.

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
      "Email client opened with your message. Please send the email to complete your inquiry."
    );
  };

  // Always show web layout if in browser, regardless of screen size
  if (typeof window !== "undefined" && Platform.OS === "web") {
    return (
      <Layout>
        <View style={styles.contactContainer}>
          <Text style={styles.contactHeading}>CONTACT US</Text>
          <View style={styles.contactInfoBox}>
          <Text style={[styles.contactLabelMobile, { fontWeight: "bold" }]}>Email:</Text>
          <Text style={styles.contactEmail}>hello@weels.ai</Text>
          </View>
        </View>
      </Layout>
    );
  }

  // Mobile app layout (native app)
  return (
    <Layout>
      {/* <FooterNavigation activePage={"/contact"} /> */}
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.contactContainerMobile}>
          <Text style={styles.contactHeadingMobile}>CONTACT US</Text>
          <View style={styles.contactInfoBoxMobile}>
            <Text style={[styles.contactLabelMobile, { fontWeight: "bold" }]}>Email:</Text>
            <Text style={styles.contactEmailMobile}>hello@weels.ai</Text>
          </View>
        </View>
      </ScrollView>
      <Footer />
    </Layout>
  );
}

const styles = StyleSheet.create({
  contactContainerMobile: {
    minHeight: 300,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f4f8fb', // matches web
    borderRadius: 20,
    shadowColor: '#2C4EEE',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.07,
    shadowRadius: 16,
    elevation: 8,
    padding: 32,
    marginTop: 60,
    marginBottom: 60,
    marginHorizontal: 16,
    maxWidth: 500,
    alignSelf: 'center',
  },
  contactHeadingMobile: {
    fontSize: 24,
    fontWeight: '700',
    color: '#2C4EEE',
    fontFamily: 'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    textTransform: 'uppercase',
    marginBottom: 24,
    letterSpacing: 1,
    textAlign: 'center',
  },
  contactInfoBoxMobile: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#2C4EEE',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
    borderWidth: 1,
    borderColor: '#e3e8f0',
    marginTop: 8,
  },
  contactLabelMobile: {
    fontSize: 16,
    color: '#333',
    fontWeight: 'bold',
    fontFamily: 'Montserrat',
    letterSpacing: 0.5,
  },
  contactEmailMobile: {
    fontSize: 16,
    color: '#000',
    fontWeight: 'bold',
    fontFamily: 'Montserrat',
    letterSpacing: 0.5,
  },
  contactContainer: {
    minHeight: '60%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f4f8fb',
    borderRadius: 20,
    boxShadow: '0 8px 32px rgba(44, 78, 238, 0.07)',
    padding: 40,
    marginTop: 60,
    marginBottom: 60,
    maxWidth: 500,
    marginLeft: 'auto',
    marginRight: 'auto',
  },
  contactHeading: {
    fontSize: scaleFont(24),
    fontWeight: '700',
    color: '#2C4EEE',
    fontFamily: 'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    textTransform: 'uppercase',
    marginBottom: 24,
    letterSpacing: 1,
    textAlign: 'center',
  },

  contactInfoBox: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    boxShadow: '0 4px 16px rgba(44, 78, 238, 0.08)',
    borderWidth: 1,
    borderColor: '#e3e8f0',
  },
  contactLabel: {
    fontSize: 16,
    color: '#333',
    fontWeight: 'bold',
    fontFamily: 'Montserrat',
    letterSpacing: 0.5,
  },
  contactEmail: {
    fontSize: 16,
    color: '#000',
    fontWeight: 'bold',
    fontFamily: 'Montserrat',
    letterSpacing: 0.5,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "flex-start",
    paddingBottom: scalePadding(10),
  },

  container: {
    flex: 1,
    backgroundColor: "#fff",
    justifyContent: "flex-start",
  },
  content: {
    paddingHorizontal: scalePadding(16),
    paddingTop: scalePadding(80),
    paddingBottom: scalePadding(20),
    alignItems: "center",
  },
  heading: {
    fontSize: scaleFont(28),
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 32,
    color: "#1a1a1a",
  },
  formContainer: {
    width: "100%",
    maxWidth: 640,
    gap: 16,
  },
  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 4,
    padding: 16,
    fontSize: scaleFont(16),
    backgroundColor: "#fff",
    marginBottom: 8,
  },
  textarea: {
    height: 100,
    textAlignVertical: "top",
  },
  button: {
    alignSelf: "center", // centers the button
    width: "33%", // one-third of the container width
    backgroundColor: "#2C4EEE",
    borderRadius: 4,
    paddingVertical: 10,
    marginTop: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "600",
    textAlign: "center",
    fontSize: scaleFont(16),
  },
});
