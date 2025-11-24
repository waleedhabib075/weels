"use client";

/**
 * @file _layout.tsx
 * @description Root layout component for the weels application.
 * Handles app initialization, theming, and global navigation setup.
 * Manages splash screen, font loading, and authentication state.
 * @version 1.0.0
 */

import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFonts } from "expo-font";
import { Stack, usePathname, useRouter } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { useCallback, useEffect, useRef, useState } from "react";
import { Animated, Platform, StyleSheet, View } from "react-native";
import "react-native-reanimated";

// Theme and context providers
import theme from "@/constants/theme";
import { ThemeProvider } from "@/hooks/useTheme";
import { CarSearchProvider } from "../context/preferencesContext";
import { NotificationProvider } from "../lib/notification-context";

// Prevent splash screen from auto-hiding
SplashScreen.preventAutoHideAsync();

/**
 * RootLayout Component
 *
 * The root layout component that wraps the entire application.
 * Handles:
 * - Font loading
 * - Splash screen management
 * - Authentication state
 * - Global theming
 * - Navigation setup
 *
 * @component
 * @returns {JSX.Element} The root layout component
 */
export default function RootLayout() {
  const pathname = usePathname();
  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null);
  const [appIsReady, setAppIsReady] = useState(false);
  const [isSplashAnimationComplete, setIsSplashAnimationComplete] =
    useState(false);

  /**
   * Loads custom fonts for the application
   * @type {[boolean, Error | null]}
   * @property {boolean} fontsLoaded - Indicates if fonts are loaded
   */
  const [fontsLoaded] = useFonts({
    Montserrat: require("../assets/fonts/Montserrat-Regular.ttf"),
    "Montserrat-Regular": require("../assets/fonts/Montserrat-Regular.ttf"),
    "Montserrat-Medium": require("../assets/fonts/Montserrat-Medium.ttf"),
    "Montserrat-SemiBold": require("../assets/fonts/Montserrat-SemiBold.ttf"),
    "Montserrat-Bold": require("../assets/fonts/Montserrat-Bold.ttf"),
    "Montserrat-Light": require("../assets/fonts/Montserrat-Light.ttf"),
    "Montserrat-Black": require("../assets/fonts/Montserrat-Black.ttf"),
    "Montserrat-Thin": require("../assets/fonts/Montserrat-Thin.ttf"),
    Nunito: require("../assets/fonts/Nunito-Regular.ttf"),
    Poppins: require("../assets/fonts/Poppins-Regular.ttf"),
    "Poppins-Regular": require("../assets/fonts/Poppins-Regular.ttf"),
    "Poppins-Medium": require("../assets/fonts/Poppins-Medium.ttf"),
    "Poppins-SemiBold": require("../assets/fonts/Poppins-SemiBold.ttf"),
    "Poppins-Bold": require("../assets/fonts/Poppins-Bold.ttf"),
    Manrope: require("../assets/fonts/Manrope-Regular.ttf"),
    Utendo: require("../assets/fonts/Utendo-Regular.ttf"),
    "Utendo-Regular": require("../assets/fonts/Utendo-Regular.ttf"),
    "Utendo-Bold": require("../assets/fonts/Utendo-Bold.ttf"),
  });

  // Animation values
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const bgColorAnimation = useRef(new Animated.Value(0)).current;

  // Typewriter effect state
  const [displayText, setDisplayText] = useState("");
  const fullText = "weels";

  useEffect(() => {
    async function prepare() {
      try {
        console.log("Preparing app...");

        // IMMEDIATELY hide the native splash screen to prevent grid
        await SplashScreen.hideAsync();

        // Check login status
        const userToken = await AsyncStorage.getItem("userToken");
        console.log("User token:", userToken);
        setIsLoggedIn(!!userToken);

        // Small delay for smooth transition
        await new Promise((resolve) => setTimeout(resolve, 300));
      } catch (e) {
        console.warn("Error during preparation:", e);
        await SplashScreen.hideAsync(); // Ensure splash is hidden even on error
      } finally {
        console.log("App is ready.");
        setAppIsReady(true);
      }
    }

    if (fontsLoaded) {
      prepare();
    }
  }, [fontsLoaded]);

  /**
   * Loads Metricool tracking script on web platform.
   */
  useEffect(() => {
    if (Platform.OS === "web" && typeof window !== "undefined") {
      const script = document.createElement("script");
      script.type = "text/javascript";
      script.src = "https://tracker.metricool.com/resources/be.js";
      script.onload = () => {
        if (window && "beTracker" in window) {
          (window as any).beTracker.t({
            hash: "a8e01490a74c681feecbf88c1647ae6b",
          });
        }
      };
      document.head.appendChild(script);
    }
  }, []);

  /**
   * Tracks page views on pathname change for Metricool.
   */
  useEffect(() => {
    if (Platform.OS === "web" && typeof window !== "undefined" && window && "beTracker" in window) {
      (window as any).beTracker.t({
        hash: "a8e01490a74c681feecbf88c1647ae6b",
      });
    }
  }, [pathname]);

  /**
   * Sets document title and loads Google Fonts on web platform.
   */
  useEffect(() => {
    if (Platform.OS === "web" && typeof document !== "undefined") {
      document.title = "weels";

      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href =
        "https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap";
      document.head.appendChild(link);
    }
  }, []);

  /**
   * Starts the splash animation by animating the logo opacity and background color.
   */
  const startSplashAnimation = useCallback(() => {
    console.log("Starting splash animation");

    // Start custom splash animation immediately
    logoOpacity.setValue(1);

    // Start typewriter effect
    setTimeout(() => {
      let currentIndex = 0;
      const typewriterInterval = setInterval(() => {
        if (currentIndex <= fullText.length) {
          setDisplayText(fullText.substring(0, currentIndex));
          currentIndex++;
        } else {
          clearInterval(typewriterInterval);

          setTimeout(() => {
            Animated.timing(bgColorAnimation, {
              toValue: 1,
              duration: 800,
              useNativeDriver: false,
            }).start(() => {
              setTimeout(() => {
                console.log("Splash animation complete.");
                setIsSplashAnimationComplete(true);
              }, 200);
            });
          }, 500);
        }
      }, 150);
    }, 500);
  }, [logoOpacity, bgColorAnimation, fullText]);

  /**
   * Handles the hiding of the splash screen once the app is ready and fonts are loaded.
   */
  const onLayoutRootView = useCallback(async () => {
    if (appIsReady && fontsLoaded && !isSplashAnimationComplete) {
      console.log("onLayoutRootView called - starting animation");
      startSplashAnimation();
    }
  }, [
    appIsReady,
    fontsLoaded,
    isSplashAnimationComplete,
    startSplashAnimation,
  ]);

  // Return null while fonts/app are loading (removed STEP 1)
  if (!fontsLoaded || !appIsReady) {
    return null;
  }

  // STEP 2: When app is ready but animation not complete → show animated splash
  if (!isSplashAnimationComplete) {
    const backgroundColor = bgColorAnimation.interpolate({
      inputRange: [0, 1],
      outputRange: ["#F8F8F8", "#F8F8F8"],
    });

    return (
      <Animated.View
        style={[styles.container, { backgroundColor }]}
        onLayout={onLayoutRootView}
      >
        <View style={styles.logoContainer}>
          <Animated.Image
            source={require("../assets/images/ring.png")}
            style={[styles.logo, { opacity: logoOpacity }]}
            resizeMode="center"
          />
          <Animated.Text style={styles.typewriterText}>
            {displayText}
          </Animated.Text>
        </View>
      </Animated.View>
    );
  }

  // Show main app with proper navigation
  return (
    <ThemeProvider>
      <CarSearchProvider>
        <NotificationProvider>
          <StatusBar style="auto" backgroundColor={theme.colors.background} />
        <Stack
          screenOptions={{
            headerShown: false,
            headerStyle: {
              backgroundColor: theme.colors.background,
            },
            headerTintColor: theme.colors.text.primary,
            headerTitleStyle: {
              fontFamily:
                Platform.OS === "ios" ? "Utendo-Regular" : "Utendo-Regular",
              fontWeight:
                Platform.OS === "ios"
                  ? theme.typography.fontWeight.semiBold
                  : "normal",
              fontSize: theme.typography.fontSize.lg,
            },
            contentStyle: {
              backgroundColor: theme.colors.background,
            },
          }}
        >
          <Stack.Screen name="index" options={{ headerShown: false }} />
          <Stack.Screen
            name="contactInformation"
            options={{ headerShown: false }}
          />
          <Stack.Screen name="premiumPlan" options={{ headerShown: false }} />
          <Stack.Screen
            name="paymentMethods"
            options={{ headerShown: false }}
          />
          <Stack.Screen name="deals" options={{ headerShown: false }} />
          <Stack.Screen name="filters" options={{ headerShown: false }} />
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="carsSwipers" options={{ headerShown: false }} />
          <Stack.Screen name="questionaire" options={{ headerShown: false }} />
          <Stack.Screen name="questions" options={{ headerShown: false }} />
          <Stack.Screen name="carDetails" options={{ headerShown: false }} />
          <Stack.Screen name="forgotpass" options={{ headerShown: false }} />
          <Stack.Screen name="newCarDetails" options={{ headerShown: false }} />
          <Stack.Screen name="carsearch" options={{ headerShown: false }} />
          <Stack.Screen name="blogpage" options={{ headerShown: false }} />
          <Stack.Screen name="forumpage" options={{ headerShown: false }} />
          <Stack.Screen name="subscriptions" options={{ headerShown: false }} />
          <Stack.Screen name="repair" options={{ headerShown: false }} />
          <Stack.Screen name="help" options={{ headerShown: false }} />
          <Stack.Screen name="support" options={{ headerShown: false }} />
          <Stack.Screen
            name="accountTypeTest"
            options={{ headerShown: false }}
          />
          <Stack.Screen name="+not-found" />
          <Stack.Screen name="aboutweels" options={{ headerShown: false }} />
          <Stack.Screen
            name="RepairServices"
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="RecommendedShops"
            options={{ headerShown: false }}
          />
          <Stack.Screen name="addServices" options={{ headerShown: false }} />
          <Stack.Screen name="mechanic" options={{ headerShown: false }} />
          <Stack.Screen name="notifications" options={{ headerShown: false }} />
        </Stack>
        </NotificationProvider>
      </CarSearchProvider>
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  logoContainer: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "center",
    gap: 5,
  },
  logo: {
    width: 60,
    height: 60,
    resizeMode: "contain",
  },
  typewriterText: {
    fontFamily: Platform.OS === "web" ? '"Utendo", sans-serif' : "Utendo",
    fontWeight: Platform.OS === "web" ? "400" : "normal",
    letterSpacing: 0.1,
    color: "#000000",
    fontSize: 30,
    includeFontPadding: false,
    textAlignVertical: "bottom",
    textTransform: "lowercase",
    marginTop: 20,
    paddingBottom: 10,
  },
});
