"use client";
import Layout from "@/components/layout";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { getSupabaseClient } from "../config/supabase";
import { getFontStyle } from "../utils/fontHelper";
import CustomButton from "./components/custombutton";

export default function JoinScreen() {
  const router = useRouter();
  const [subscribeName, setSubscribeName] = useState("");
  const [subscribeEmail, setSubscribeEmail] = useState("");
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [subscriptionMessage, setSubscriptionMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleSubscribe = async () => {
    if (!subscribeName || !subscribeEmail)
      return alert("Please fill in both fields");

    try {
      setIsSubscribing(true);
      setSubscriptionMessage(null);

      const supabase = getSupabaseClient();
      const { error } = await supabase.from("mailing_list").insert([
        {
          name: subscribeName,
          email: subscribeEmail,
          subscribed_at: new Date().toISOString(),
        },
      ]);

      if (error) {
        setSubscriptionMessage({ type: "error", text: error.message });
      } else {
        setSubscriptionMessage({
          type: "success",
          text: "Successfully subscribed!",
        });
        setSubscribeEmail("");
        setSubscribeName("");
      }
    } catch {
      setSubscriptionMessage({
        type: "error",
        text: "Failed to subscribe. Try again later.",
      });
    } finally {
      setIsSubscribing(false);
    }
  };

  return (
    <Layout>
      <View style={styles.container}>
        <View style={styles.backButtonContainer}>
          <CustomButton
            title="Back"
            onPress={() => router.push("/")}
            icon="arrow-back"
            style={styles.backButton}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.heading}>JOIN OUR MAILING LIST</Text>
          <Text style={styles.subtext}>
            Be the first to be notified of the launch of our mobile app!
          </Text>

          <View style={styles.formContainer}>
            <TextInput
              placeholder="Name*"
              value={subscribeName}
              onChangeText={setSubscribeName}
              style={styles.input}
            />
            <TextInput
              placeholder="Email*"
              value={subscribeEmail}
              onChangeText={setSubscribeEmail}
              style={styles.input}
              keyboardType="email-address"
            />

            {subscriptionMessage && (
              <Text
                style={
                  subscriptionMessage.type === "success"
                    ? styles.success
                    : styles.error
                }
              >
                {subscriptionMessage.text}
              </Text>
            )}

            {isSubscribing ? (
              <TouchableOpacity
                style={[styles.button, styles.disabled]}
                disabled
              >
                <ActivityIndicator color="#fff" />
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
      </View>
    </Layout>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, // ✅ full height
    backgroundColor: "#fff",
  },
  backButtonContainer: {
    position: "absolute",
    top: 20,
    left: 20,
    zIndex: 100,
  },
  backButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    minWidth: 80,
  },
  section: {
    flex: 1, // ✅ take available height
    justifyContent: "center", // centers vertically
    alignItems: "center",
    padding: 20,
    backgroundColor: "#fff",
  },
  heading: {
    fontSize: 30,
    ...getFontStyle("Montserrat", "700"),
    color: "#2C4EEE",
    marginBottom: 18,
    textAlign: "center",
  },
  subtext: { fontSize: 16, marginBottom: 18, textAlign: "center" },
  formContainer: { width: "100%", maxWidth: 500, gap: 16 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    padding: 12,
    fontSize: 16,
    marginBottom: 12,
  },
  button: {
    alignSelf: "center",
    width: "50%",
    paddingVertical: 12,
    backgroundColor: "#2C4EEE",
    borderRadius: 8,
  },
  disabled: { backgroundColor: "#93c5fd" },
  success: { color: "green", marginBottom: 10 },
  error: { color: "red", marginBottom: 10 },
});
