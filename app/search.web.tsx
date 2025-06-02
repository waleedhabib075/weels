"use client"
import Layout from "@/components/layout"
import { useEffect } from "react"
import { Dimensions, Platform, StyleSheet, View } from "react-native"
import Footer from "../components/footer"

const { height: SCREEN_HEIGHT } = Dimensions.get("window")

export default function search() {
  useEffect(() => {
    console.log("Search page loaded")
  }, [])

  // Always show web layout if in browser, regardless of screen size
  if (typeof window !== "undefined" && Platform.OS === "web") {
    return (
      <Layout>
        <View style={styles.container}>
          <View style={styles.webviewContainer}>
            <iframe src="https://micarbuddy.com/search/" style={styles.webIframe} frameBorder="0" />
          </View>
        </View>
      </Layout>
    )
  }

  // Mobile app layout (native app)
  const WebView = require("react-native-webview").default

  return (
    <Layout>
      <View style={styles.container}>
        <View style={styles.webviewContainer}>
          <WebView source={{ uri: "https://micarbuddy.com/search/" }} style={styles.webview} />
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
    height: SCREEN_HEIGHT - 120,
  },
  webIframe: {
    width: "100%",
    height: SCREEN_HEIGHT - 120,
  },
})
