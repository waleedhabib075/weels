"use client"
import type React from "react"
import { View, StyleSheet, ScrollView, Platform } from "react-native"
import FooterNavigation from "./FooterNavigation"
import Header from "../components/Header"
import SocialIcons from "../components/SocialIcons"
import Footer from "./footer"
import { useWindowDimensions } from "react-native"

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const { width } = useWindowDimensions()
  // Only consider desktop for screens 1024px and above
  const isDesktop = width >= 1048
  const isMobile = width < 768
  const isTabletOrSmaller = width <= 834


  return (
    <View style={styles.container}>
      {/* Fixed Header */}
      <View style={styles.fixedTop}>
        <Header />
        {/* Only show SocialIcons on mobile */}
        {isTabletOrSmaller && <SocialIcons />}
      </View>

      {/* Scrollable Content */}
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.scrollInner}>
          {children}
          <Footer />
        </View>
      </ScrollView>

      {/* Fixed Bottom Navigation - Only on non-desktop */}
      <View style={styles.fixedBottom}>
        <FooterNavigation />
      </View>

      {/* Social Intents Chat - Only on web */}
      {/* Chat functionality moved to specific pages */}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  fixedTop: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    backgroundColor: "white",
  },
  fixedBottom: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    backgroundColor: "white",
  },
  scrollContent: {
    paddingTop: 72, // Header height
    paddingBottom: 100, // Footer nav + spacing
  },
  scrollInner: {
    flexGrow: 1,
  },
})
