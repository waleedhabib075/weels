"use client";
import Layout from "@/components/layout";
import { getFontStyle } from "@/utils/fontHelper";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Dimensions,
  Image,
  ImageStyle,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from "react-native";
import { getSupabaseClient } from "../config/supabase";
import CustomButton from "./components/custombutton";

// Get device dimensions
const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");
const scale = Math.min(SCREEN_WIDTH / 375, 2); // allow bigger scale on large screens
const isDesktop = SCREEN_WIDTH >= 768;

export default function HomeScreen() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [subscribeEmail, setSubscribeEmail] = useState("");
  const [subscribeName, setSubscribeName] = useState("");
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [subscriptionMessage, setSubscriptionMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const router = useRouter();

  const handleChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleEarlyAccess = () => {
    if (!subscribeName || !subscribeEmail) {
      alert("Please fill in both name and email fields");
      return;
    }

    // Format the email subject and body
    const subject = encodeURIComponent("EARLY APP ACCESS");
    const body = encodeURIComponent(
      `Name: ${subscribeName}\nEmail: ${subscribeEmail}`
    );

    // Create the mailto link
    const mailtoLink = `mailto:hello@weels.ai?subject=${subject}&body=${body}`;

    // Open the email client
    window.open(mailtoLink, "_blank");

    // Clear the form fields after successful submission
    setSubscribeEmail("");
    setSubscribeName("");
  };

  const handleSubscribe = async () => {
    if (!subscribeName || !subscribeEmail) {
      alert("Please fill in both name and email fields");
      return;
    }

    try {
      setIsSubscribing(true);
      setSubscriptionMessage(null);

      // Get the Supabase client
      const supabase = getSupabaseClient();

      // Insert data directly
      const { error } = await supabase.from("mailing_list").insert([
        {
          name: subscribeName,
          email: subscribeEmail,
          subscribed_at: new Date().toISOString(),
        },
      ]);

      if (error) {
        setSubscriptionMessage({
          type: "error",
          text: error.message,
        });
        console.error("Subscription error:", error);
      } else {
        setSubscriptionMessage({
          type: "success",
          text: "Successfully subscribed to mailing list!",
        });
        // Clear the form fields after successful submission
        setSubscribeEmail("");
        setSubscribeName("");
      }
    } catch (error) {
      setSubscriptionMessage({
        type: "error",
        text: "Failed to subscribe. Please try again later.",
      });
      console.error("Subscription error:", error);
    } finally {
      setIsSubscribing(false);
    }
  };

  const handleContactSubmit = () => {
    if (!formData.name || !formData.email || !formData.message) {
      alert("Please fill in all fields");
      return;
    }

    // Format the email subject and body
    const subject = encodeURIComponent("Contact Form Submission");
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nMessage: ${formData.message}`
    );

    // Create the mailto link
    const mailtoLink = `mailto:hello@weels.ai?subject=${subject}&body=${body}`;

    // Open the email client
    window.open(mailtoLink, "_blank");

    // Clear the form fields after successful submission
    setFormData({ name: "", email: "", message: "" });
    alert("Message sent!");
  };

  return (
    <Layout>
      <ScrollView style={styles.container}>
        {/* Hero Section */}
        <LinearGradient
          colors={["#000000", "#1a1a1a", "#ffffff"]}
          style={styles.heroContainer}
        >
          <View
            style={
              isDesktop ? styles.heroContentDesktop : styles.heroContentMobile
            }
          >
            <View
              style={isDesktop ? styles.heroTextDesktop : styles.heroTextMobile}
            >
              <Text
                style={
                  isDesktop
                    ? styles.heroHeadingDesktop
                    : styles.heroHeadingMobile
                }
              >
                Finding and maintaining{"\n"}
                your perfect used car
              </Text>
            </View>
            <View
              style={
                isDesktop
                  ? styles.heroImageContainerDesktop
                  : styles.heroImageContainerMobile
              }
            >
              <Image
                source={require("../assets/images/lamboo.png")}
                style={
                  isDesktop ? styles.heroImageDesktop : styles.heroImageMobile
                }
                resizeMode="contain"
              />
            </View>
          </View>
        </LinearGradient>

        {/* Our Mission Section */}
        <View style={styles.section}>
          <Text style={styles.sectionHeading}>OUR MISSION</Text>
          <View style={styles.imageContainer}>
            <Image
              source={require("../assets/images/car.png")}
              style={styles.aboutImage}
              resizeMode="contain"
            />
          </View>
          <View style={styles.textContainer}>
            <Text style={styles.paragraph}>
              <Text style={styles.bold}>weels</Text> is on a mission to empower
              car owners.
            </Text>
            <Text style={styles.paragraph}>
              A car is your lifeline to work, school, and your daily activities.
            </Text>
            <Text style={styles.paragraph}>
              It should be reliable, low cost, attractive, and fun.
            </Text>
            <Text style={styles.paragraph}>
              We'll look out for your best interest in buying and maintaining
              your car by
            </Text>
            <View style={styles.bulletList}>
              <Text style={styles.bulletItem}>
                • searching for a car that meets your needs, is reliable and
                maintainable, and a good value, and
              </Text>
              <Text style={styles.bulletItem}>
                • informing you of needed repairs and maintenance and guiding
                you to trustworthy service.
              </Text>
            </View>
            <Text style={styles.paragraph}>
              Join our Mailing List to see how we plan to{" "}
              <Text style={styles.bold}>"OCCUPY BIG AUTO"</Text>
            </Text>
          </View>
        </View>

        {/* Mailing List Section */}
        <View style={styles.section} id="mailingList">
          <Text
            style={[
              styles.paragraph,
              {
                textAlign: "center",
                fontSize: 30,
                ...getFontStyle("Montserrat", "700"),
                marginBottom: 18,
                color: "#2C4EEE",
              },
            ]}
          >
            JOIN OUR MAILING LIST
          </Text>
          <Text style={[styles.paragraph, { textAlign: "center" }]}>
            Be the first to be notified of the launch of our mobile app!
          </Text>
          <View style={styles.formContainer}>
            <TextInput
              placeholder="Name*"
              value={subscribeName}
              onChangeText={setSubscribeName}
              style={[styles.input, styles.emailInput]}
              editable={!isSubscribing}
            />
            <TextInput
              placeholder="Email*"
              value={subscribeEmail}
              onChangeText={setSubscribeEmail}
              style={[styles.input, styles.emailInput]}
              keyboardType="email-address"
              editable={!isSubscribing}
            />
            {subscriptionMessage && (
              <Text
                style={[
                  styles.messageText,
                  subscriptionMessage.type === "success"
                    ? styles.successMessage
                    : styles.errorMessage,
                ]}
              >
                {subscriptionMessage.text}
              </Text>
            )}
            {isSubscribing ? (
              <TouchableOpacity
                style={[styles.button, styles.buttonDisabled]}
                disabled={true}
              >
                <ActivityIndicator color="#fff" size="small" />
              </TouchableOpacity>
            ) : (
              <CustomButton
                title="Submit"
                onPress={handleSubscribe}
                icon="mail"
                style={styles.button}
              />
            )}
          </View>
        </View>
      </ScrollView>
    </Layout>
  );
}

// Adaptive scaling functions
const scaleFont = (size: number) => {
  const scale = Math.min(SCREEN_WIDTH / 375, 1.5); // Cap scaling at 1.5x
  return Math.round(size * scale);
};

const scalePadding = (size: number) => {
  const scale = Math.min(SCREEN_WIDTH / 375, 2); // Cap scaling at 2x
  return Math.round(size * scale);
};

const styles = StyleSheet.create<{
  container: ViewStyle;
  heroContainer: ViewStyle;
  heroContentMobile: ViewStyle;
  heroContentDesktop: ViewStyle;
  heroTextMobile: ViewStyle;
  heroTextDesktop: ViewStyle;
  heroHeadingMobile: TextStyle;
  heroHeadingDesktop: TextStyle;
  heroImageContainerMobile: ViewStyle;
  heroImageContainerDesktop: ViewStyle;
  heroImageMobile: ImageStyle;
  heroImageDesktop: ImageStyle;
  section: ViewStyle;
  sectionHeading: TextStyle;
  subHeading: TextStyle;
  imageContainer: ViewStyle;
  aboutImage: ImageStyle;
  textContainer: ViewStyle;
  paragraph: TextStyle;
  bold: TextStyle;
  boldParagraph: TextStyle;
  bulletList: ViewStyle;
  bulletItem: TextStyle;
  formContainer: ViewStyle;
  input: TextStyle;
  textarea: TextStyle;
  button: ViewStyle;
  buttonText: TextStyle;
  emailInput: TextStyle;
  messageText: TextStyle;
  successMessage: TextStyle;
  errorMessage: TextStyle;
  buttonDisabled: ViewStyle;
}>({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  } as ViewStyle,
  // Hero Section
  heroContainer: {
    width: "100%",
    minHeight: isDesktop ? SCREEN_HEIGHT * 0.8 : SCREEN_HEIGHT,
    paddingHorizontal: 0, // Remove horizontal padding
    justifyContent: "center",
    alignItems: "center",
  } as ViewStyle,
  heroContentMobile: {
    flex: 1,
    width: "100%",
    maxWidth: 1200,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  } as ViewStyle,
  heroContentDesktop: {
    flex: 1,
    width: "100%",
    maxWidth: 800,
    alignItems: "flex-start",
    justifyContent: "center",
    paddingLeft: 16, // Add left padding only
    paddingRight: 20,
    paddingVertical: 20,
  } as ViewStyle,
  heroTextMobile: {
    width: "100%",
    alignItems: "flex-start",
    paddingHorizontal: 10,
    marginTop: 30,
    paddingLeft: 20,
  } as ViewStyle,
  heroTextDesktop: {
    width: "100%",
    alignItems: "flex-start",
    justifyContent: "flex-start",
    marginBottom: 20,
    paddingLeft: 4, // Minimal left padding
    alignSelf: "flex-start",
  } as ViewStyle,
  heroHeadingMobile: {
    color: "#fff",
    fontSize: scaleFont(24),
    fontWeight: "700",
    textAlign: "left",
    lineHeight: scaleFont(28),
    marginBottom: 20,
    marginTop: 10,
    paddingHorizontal: 10,
    paddingLeft: 20,
  } as TextStyle,
  heroHeadingDesktop: {
    color: "#fff",
    fontSize: scaleFont(27), // Reduced by 25% from 36
    fontWeight: "700",
    textAlign: "left",
    lineHeight: scaleFont(33), // Reduced by 25% from 44
    marginBottom: 15, // Reduced spacing
    alignSelf: "flex-start", // Ensure left alignment
  } as TextStyle,
  heroImageContainerMobile: {
    width: "100%",
    alignItems: "flex-start",
    justifyContent: "center",
    padding: 20,
  } as ViewStyle,
  heroImageContainerDesktop: {
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  } as ViewStyle,
  heroImageMobile: {
    width: "100%",
    maxWidth: 500,
    height: undefined,
    aspectRatio: 1.5,
    resizeMode: "contain",
  } as ImageStyle,
  heroImageDesktop: {
    width: "75%", // Reduced by 25% from 800
    maxWidth: 600, // Reduced by 25% from 800
    height: undefined,
    aspectRatio: 2,
    resizeMode: "contain",
    alignSelf: "center", // Center the image
  } as ImageStyle,

  // Sections
  section: {
    paddingHorizontal: scalePadding(15),
    paddingVertical: scalePadding(30),
    backgroundColor: "#fff",
    alignItems: "center",
  },
  sectionHeading: {
    fontSize: 30,
    ...getFontStyle("Montserrat", "700"),
    color: "#2C4EEE",
    marginBottom: 18,
    textAlign: "center",
  },
  subHeading: {
    fontSize: 20,
    color: "#000",
    textAlign: "left",
    marginBottom: 24,
  },
  imageContainer: {
    width: "100%",
    alignItems: "center",
    marginBottom: 24,
  },
  aboutImage: {
    width: isDesktop ? "80%" : "100%",
    height: isDesktop ? SCREEN_HEIGHT * 0.3 : SCREEN_HEIGHT * 0.3,
    maxHeight: 400,
    resizeMode: "contain",
  },

  textContainer: {
    width: "100%",
    maxWidth: 600,
    alignSelf: "center",
    paddingLeft: scalePadding(25),
    paddingRight: scalePadding(5),
    alignItems: "flex-start",
  },
  paragraph: {
    fontSize: 18,
    color: "#000",
    marginBottom: 15,
    textAlign: "left",
    lineHeight: 27,
  },
  bold: {
    fontWeight: "bold",
  },
  boldParagraph: {
    fontSize: 18,
    fontWeight: "700",
    color: "#000",
    textAlign: "left",
    marginTop: 15,
    lineHeight: 27,
  },
  bulletList: {
    width: "100%",
    paddingLeft: 20,
    paddingRight: 0,
    marginBottom: 15,
  },
  bulletItem: {
    fontSize: 18,
    color: "#000",
    marginBottom: 9,
    textAlign: "left",
    lineHeight: 27,
  },

  // Forms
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
    marginBottom: 16,
  },
  textarea: {
    height: 100,
    textAlignVertical: "top",
  },
  button: {
    alignSelf: "center",
    width: "33%",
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
    fontWeight: "600",
    textAlign: "center",
    fontSize: scaleFont(16),
  },
  emailInput: {
    borderColor: "#4b5563",
    borderWidth: 1.5,
    fontSize: scaleFont(16),
  },
  messageText: {
    fontSize: scaleFont(14),
    textAlign: "center",
    marginBottom: 16,
    paddingHorizontal: 10,
  },
  successMessage: {
    color: "#10b981",
  },
  errorMessage: {
    color: "#ef4444",
  },
  buttonDisabled: {
    backgroundColor: "#93c5fd",
    opacity: 0.7,
  },
});
