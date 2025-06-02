"use client"
import Layout from "@/components/layout"
import { useEffect } from "react"
import { Dimensions, Platform, StyleSheet, View } from "react-native"
import WebView from "react-native-webview"
import Footer from "../components/footer"
export const options = {
  headerShown: false,
}
// Get device dimensions for scaling
const { height: SCREEN_HEIGHT } = Dimensions.get("window")

export default function blog() {
  useEffect(() => {
    console.log("Blog page loaded")
  }, [])

  // Always show web layout if in browser, regardless of screen size
  if (typeof window !== "undefined" && Platform.OS === "web") {
    return (
      <Layout>
        <View style={styles.container}>
          <View style={styles.webviewContainer}>
            <iframe
              src="https://micarbuddy.com/"
              style={{
                width: "100%",
                height: SCREEN_HEIGHT - 120, // Adjust height to account for header
                border: "none",
              }}
              frameBorder="0"
            />
          </View>
        </View>
      </Layout>
    )
  }

  // Mobile app layout (native app)
  return (
    <Layout>
      <View style={styles.container}>
        <View style={styles.webviewContainer}>
          <WebView source={{ uri: "https://micarbuddy.com/" }} style={styles.webview} />
        </View>
        <Footer />
      </View>
    </Layout>
  )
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
    height: SCREEN_HEIGHT - 120, // Adjust from 80 to 120
  },
  iframe: {
    width: "100%",
    height: SCREEN_HEIGHT - 80,
  },
})
