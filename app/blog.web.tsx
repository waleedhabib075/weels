"use client";

import Layout from "@/components/layout";
import Footer from "../components/footer";
import { useEffect, useState } from "react";
import { Dimensions, Platform, StyleSheet, View } from "react-native";
import WebView from "react-native-webview";

export const options = {
  headerShown: false,
};

const { height: SCREEN_HEIGHT } = Dimensions.get("window");

export default function blog() {
    // State to force iframe/WebView reload by changing the URI
  const [nocache, setNocache] = useState(Date.now());

  useEffect(() => {
        // Update nocache to a new timestamp to prevent caching issues
    setNocache(Date.now()); // set once when page loads
    console.log("Blog page loaded");
  }, []);

  if (typeof window !== "undefined" && Platform.OS === "web") {
    return (
      <Layout>
        <View style={styles.container}>
          <View style={styles.webviewContainer}>
            <iframe
              src={`https://micarbuddy.com/?nocache=${nocache}`}
              style={{
                width: "100%",
                height: SCREEN_HEIGHT - 120,
                border: "none",
              }}
              frameBorder="0"
            />
          </View>
        </View>
      </Layout>
    );
  }

  // Mobile fallback (native app)
  return (
    <Layout>
      <View style={styles.container}>
        <View style={styles.webviewContainer}>
          <WebView
            source={{ uri: `https://micarbuddy.com/?nocache=${nocache}` }}
            style={styles.webview}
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
    backgroundColor: "#fff",
  },
  webviewContainer: {
    flex: 1,
    marginTop: 16,
  },
  webview: {
    width: "100%",
    height: SCREEN_HEIGHT - 120,
  },
  iframe: {
    width: "100%",
    height: SCREEN_HEIGHT - 80,
  },
});
