"use client";

import Layout from "@/components/layout";
import { useEffect, useState } from "react";
import { Dimensions, Platform, StyleSheet, View } from "react-native";
import WebView from "react-native-webview";
import Footer from "../components/footer";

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

    // Set initial title
    document.title = "Blog | weels";

    // Function to handle messages from iframe
    const handleMessage = (event: MessageEvent) => {
      if (
        event.data &&
        typeof event.data === "object" &&
        event.data.type === "TITLE_UPDATE"
      ) {
        document.title = `${event.data.title} | weels Blog`;
      }
    };

    // Add event listener for messages from iframe
    window.addEventListener("message", handleMessage);

    // Clean up
    return () => {
      window.removeEventListener("message", handleMessage);
      document.title = "weels";
    };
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
              onLoad={(e) => {
                // Set a default title in case the iframe doesn't send a title update
                document.title = "Blog | weels";
              }}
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
    top: 100,
  },
  webviewContainer: {
    flex: 1,
    marginTop: 50,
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
