"use client"
import type React from "react"
import { View, StyleSheet, ScrollView, Platform } from "react-native"
import FooterNavigation from "./FooterNavigation"
import Header from "../components/Header"
import SocialIcons from "../components/SocialIcons"
import Footer from "./footer"
import { useWindowDimensions } from "react-native"
import { useEffect, useState } from "react"

// Create a simple component that will be used as a fallback
const FallbackComponent = () => null;

// Initialize with fallback component
let SocialIntentsChat: React.ComponentType = FallbackComponent;

// Only attempt to load the actual component on the client side
if (typeof window !== 'undefined') {
  try {
    // Use require instead of dynamic import for better compatibility
    const loadComponent = () => {
      try {
        // @ts-ignore - Using require to avoid dynamic import issues
        const module = require('./web/SocialIntentsChat').default;
        SocialIntentsChat = module;
      } catch (error) {
        console.warn('Failed to load SocialIntentsChat component', error);
      }
    };
    
    // Load the component
    loadComponent();
    
    // Add global error handler for Social Intents
    const handleError = (event: ErrorEvent) => {
      if ((event.message && event.message.includes('SocialIntents')) || 
          (event.filename && event.filename.includes('socialintents'))) {
        console.error('Social Intents error:', event.error);
        // You might want to implement a fallback or retry mechanism here
      }
    };
    
    window.addEventListener('error', handleError);
    
    // Cleanup event listener on unmount
    window.addEventListener('beforeunload', () => {
      window.removeEventListener('error', handleError);
    });
  } catch (error) {
    console.error('Error setting up Social Intents:', error);
  }
}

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
      {Platform.OS === 'web' && <SocialIntentsChat />}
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
