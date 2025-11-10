"use client";
import Layout from "@/components/layout";
import { Ionicons } from "@expo/vector-icons";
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
        {/* <View style={styles.backButtonContainer}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.push("/")}
          >
            <Ionicons
              name="arrow-back"
              size={20}
              color="#fff"
              style={styles.buttonIcon}
            />
            <Text style={styles.buttonText}>Back</Text>
          </TouchableOpacity>
        </View> */}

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
                style={[styles.submitButton, styles.disabled]}
                disabled
              >
                <ActivityIndicator color="#fff" />
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                style={styles.submitButton}
                onPress={handleSubscribe}
              >
                <Ionicons
                  name="mail"
                  size={20}
                  color="#fff"
                  style={styles.buttonIcon}
                />
                <Text style={styles.buttonText}>Submit</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </View>
    </Layout>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  backButtonContainer: {
    position: "absolute",
    top: 100,
    left: 20,
    zIndex: 100,
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#11ac3f",
    paddingHorizontal: 16,
    borderRadius: 8,
    minHeight: 45,
    minWidth: 110,
  },
  section: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 40,
    backgroundColor: "#fff",
    paddingVertical: 60,
  },
  heading: {
    fontSize: 30,
    ...getFontStyle("Montserrat", "700"),
    color: "#11ac3f",
    marginBottom: 32,
    textAlign: "center",
  },
  subtext: {
    fontSize: 16,
    marginBottom: 48,
    textAlign: "center",
    lineHeight: 24,
  },
  formContainer: {
    width: "100%",
    maxWidth: 500,
    gap: 24,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    padding: 16,
    fontSize: 16,
    marginBottom: 20,
  },
  submitButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#11ac3f",
    paddingHorizontal: 16,
    borderRadius: 8,
    minHeight: 45,
    minWidth: 150,
    alignSelf: "center",
    marginTop: 12,
  },
  buttonIcon: {
    marginRight: 8,
    alignSelf: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
    textAlignVertical: "center",
    includeFontPadding: false,
    lineHeight: 20,
    textTransform: "uppercase",
  },
  disabled: {
    backgroundColor: "#93c5fd",
  },
  success: {
    color: "green",
    marginBottom: 10,
  },
  error: {
    color: "red",
    marginBottom: 10,
  },
});
