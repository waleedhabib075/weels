"use client"
import Layout from "@/components/layout"
import { useEffect, useState } from "react"
import { Dimensions, Platform, StyleSheet, View } from "react-native"
import Footer from "../components/footer"

const { height: SCREEN_HEIGHT } = Dimensions.get("window")

export default function search() {
  // State to force iframe/WebView reload by changing the URI
  const [nocache, setNocache] = useState(Date.now());

  useEffect(() => {
    // Update nocache to a new timestamp to prevent caching issues
    setNocache(Date.now()); // set once when page loads
    console.log("Search page loaded");
  }, []);

  // Always show web layout if in browser, regardless of screen size
  if (typeof window !== "undefined" && Platform.OS === "web") {
    return (
      <Layout>
        <View style={styles.container}>
          <View style={styles.webviewContainer}>
            {/* Added nocache to prevent caching issues */}
            <iframe src={`https://micarbuddy.com/search/?nocache=${nocache}`} style={styles.webIframe} frameBorder="0" />
          </View>
        </View>
      </Layout>
    );
  }

  // Mobile app layout (native app)
  const WebView = require("react-native-webview").default;

  return (
    <Layout>
      <View style={styles.container}>
        <View style={styles.webviewContainer}>
          {/* Added nocache to prevent caching issues on the mobile app */}
          <WebView source={{ uri: `https://micarbuddy.com/search/?nocache=${nocache}` }} style={styles.webview} />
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
    top :100
  },
  webviewContainer: {
    flex: 1,
    marginTop: 16,
  },
  webview: {
    width: "100%",
    height: SCREEN_HEIGHT - 120,
  },
  webIframe: {
    width: "100%",
    height: SCREEN_HEIGHT - 120,
  },
})
