"use client";

import Layout from "@/components/layout";
import { useEffect, useState } from "react";
import {
  Dimensions,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import WebView from "react-native-webview";
import Footer from "../components/footer";
import CustomButton from "./components/custombutton";

export const options = {
  headerShown: false,
};

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");

export default function forum() {
  const [nocache, setNocache] = useState(Date.now());

  useEffect(() => {
    setNocache(Date.now());
    console.log("Forum page loaded");

    if (typeof document !== "undefined") {
      document.title = "Forum | weels";
    }
  }, []);

  const openForumInNewWindow = () => {
    if (typeof window !== "undefined") {
      window.open(
        "https://discourse.weels.ai/",
        "_blank",
        "noopener,noreferrer"
      );
    }
  };

  if (typeof window !== "undefined" && Platform.OS === "web") {
    // Show same layout as forumpage.tsx - button opens forum in new window
    return (
      <Layout>
        <SafeAreaView style={styles.container}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.pageTitle}>COMMUNITY FORUM</Text>
          </View>

          {/* Content */}
          <View style={styles.content}>
            <Text style={styles.title}>
              Join the weels community discussion
            </Text>
            <Text style={styles.description}>
              Connect with other users, ask questions, and share your
              experiences
            </Text>
            {/* Buttons */}
            <View style={styles.buttonContainer}>
              <CustomButton
                title="Forum"
                onPress={openForumInNewWindow}
                icon="forum"
                style={styles.button}
              />
            </View>
          </View>
        </SafeAreaView>
      </Layout>
    );
  }

  // Mobile fallback (native app) - use WebView
  return (
    <Layout>
      <View style={styles.container}>
        <View style={styles.webviewContainer}>
          <WebView
            source={{ uri: `https://discourse.weels.ai/?nocache=${nocache}` }}
            style={styles.webview}
            nestedScrollEnabled
            scrollEnabled
          />
        </View>
        <Footer />
      </View>
    </Layout>
  );
}

const styles = StyleSheet.create({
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
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "center",
    width: "100%",
    maxWidth: 400,
    gap: 16,
  },
  button: {
    width: "50%",
    maxWidth: 200,
  },
  webviewContainer: {
    flex: 1,
    marginTop: 50,
  },
  webview: {
    width: "100%",
    height: SCREEN_HEIGHT - 120,
  },
});
