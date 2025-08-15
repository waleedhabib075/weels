"use client";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFonts } from "expo-font";
import { Stack, usePathname, useRouter } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { useCallback, useEffect, useRef, useState } from "react";
import { Animated, Platform, StyleSheet, Text, View } from "react-native";
import "react-native-reanimated";

// Import our custom theme provider and theme
import theme from "@/constants/theme";
import { ThemeProvider } from "@/hooks/useTheme";

import { CarSearchProvider } from "../context/preferencesContext";

// Keep the splash screen visible while we fetch resources
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const pathname = usePathname();
  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null);
  const [appIsReady, setAppIsReady] = useState(false);
  const [isSplashAnimationComplete, setIsSplashAnimationComplete] =
    useState(false);

  // Improved font loading with explicit names for different platforms and weights
  const [fontsLoaded] = useFonts({
    // Register all the font variants you need
    Montserrat: require("../assets/fonts/Montserrat-Regular.ttf"),
    "Montserrat-Regular": require("../assets/fonts/Montserrat-Regular.ttf"),
    "Montserrat-Medium": require("../assets/fonts/Montserrat-Medium.ttf"),
    "Montserrat-SemiBold": require("../assets/fonts/Montserrat-SemiBold.ttf"),
    "Montserrat-Bold": require("../assets/fonts/Montserrat-Bold.ttf"),
    "Montserrat-Light": require("../assets/fonts/Montserrat-Light.ttf"),
    "Montserrat-Black": require("../assets/fonts/Montserrat-Black.ttf"),
    "Montserrat-Thin": require("../assets/fonts/Montserrat-Thin.ttf"),
    Nunito: require("../assets/fonts/Nunito-Regular.ttf"),
    
    // Poppins fonts for consistent text rendering
    'Poppins': require("../assets/fonts/Poppins-Regular.ttf"),
    'Poppins-Regular': require("../assets/fonts/Poppins-Regular.ttf"),
    'Poppins-Medium': require("../assets/fonts/Poppins-Medium.ttf"),
    'Poppins-SemiBold': require("../assets/fonts/Poppins-SemiBold.ttf"),
    'Poppins-Bold': require("../assets/fonts/Poppins-Bold.ttf"),
    
    Manrope: require("../assets/fonts/Manrope-Regular.ttf"),
  });

  // Animation values
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const textWidth = useRef(new Animated.Value(0)).current;

  // Typewriter effect state
  const [displayText, setDisplayText] = useState("");
  const fullText = "weels";

  // Background color animation
  const bgColorAnimation = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    async function prepare() {
      try {
        console.log("Preparing app...");

        // Check login status
        const userToken = await AsyncStorage.getItem("userToken");
        console.log("User token:", userToken);
        setIsLoggedIn(!!userToken);
        if (!userToken) {
          router.replace("/");
        }

        // Artificially delay for a smoother transition
        await new Promise((resolve) => setTimeout(resolve, 500));
      } catch (e) {
        console.warn("Error during preparation:", e);
      } finally {
        console.log("App is ready.");
        setAppIsReady(true);
      }
    }

    prepare();
  }, []);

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

  useEffect(() => {
    if (Platform.OS === "web" && typeof document !== "undefined") {
      document.title = "Weels";

      // Add Google Fonts link for Poppins
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href =
        "https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap";
      document.head.appendChild(link);
    }
  }, []);

  const onLayoutRootView = useCallback(async () => {
    console.log("onLayoutRootView called.");
    console.log("appIsReady:", appIsReady, "fontsLoaded:", fontsLoaded);

    if (appIsReady && fontsLoaded) {
      // Hide the native splash screen
      await SplashScreen.hideAsync();
      console.log("Splash screen hidden.");

      // Fade in the logo
      Animated.timing(logoOpacity, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }).start();

      // Start typewriter effect after logo appears
      setTimeout(() => {
        let currentIndex = 0;

        // Create interval for typewriter effect
        const typewriterInterval = setInterval(() => {
          if (currentIndex <= fullText.length) {
            setDisplayText(fullText.substring(0, currentIndex));
            currentIndex++;
          } else {
            clearInterval(typewriterInterval);

            // After typewriter completes, animate background color
            setTimeout(() => {
              Animated.timing(bgColorAnimation, {
                toValue: 1,
                duration: 800,
                useNativeDriver: false, // Color animations can't use native driver
              }).start(() => {
                // After all animations complete, finish
                setTimeout(() => {
                  console.log("Splash animation complete.");
                  setIsSplashAnimationComplete(true);
                }, 200);
              });
            }, 500);
          }
        }, 150); // Interval between each character appearing
      }, 1000);
    }
  }, [appIsReady, fontsLoaded]);

  // Don't proceed until fonts are loaded and app is ready
  if (!appIsReady || !fontsLoaded || isLoggedIn === null) {
    return null;
  }
  if (!isSplashAnimationComplete) {
    <Animated.Text style={styles.typewriterText}>{displayText}</Animated.Text>

    // Interpolate the background color from black to #F0F0F0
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
            source={require("../assets/images/weelzLogo.png")}
            style={[styles.logo, { opacity: logoOpacity }]}
            resizeMode="contain"
          />
          {/* ✅ Add this */}
          <Animated.Text style={styles.typewriterText}>
            {displayText}
          </Animated.Text>

        </View>
      </Animated.View>
    );
  }
  

  return (
    <ThemeProvider>
      <CarSearchProvider>
        <StatusBar style="auto" backgroundColor={theme.colors.background} />
        <Stack
          screenOptions={{
            headerShown: false, // Consistently hide the default header
            headerStyle: {
              backgroundColor: theme.colors.background,
            },
            headerTintColor: theme.colors.text.primary,
            headerTitleStyle: {
              fontFamily:
                Platform.OS === "ios" ? "Montserrat" : "Montserrat-SemiBold",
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
          <Stack.Screen
            name="accountTypeTest"
            options={{ headerShown: false }}
          />
          <Stack.Screen name="+not-found" />
          <Stack.Screen name="aboutWeels" options={{ headerShown: false }} />
          <Stack.Screen
            name="RepairServices"
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="RecommendedShops"
            options={{ headerShown: false }}
          />
          <Stack.Screen name="addServices" options={{ headerShown: false }} />
        </Stack>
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
    alignItems: "center", // <-- Changed from "flex-end"
    justifyContent: "center",
  },

  logo: {
    width: 60,
    height: 60,
    resizeMode: "contain",
  },
  typewriterText: {
    fontFamily: Platform.OS === 'web' ? '"Poppins", sans-serif' : 'Poppins-SemiBold',
    fontSize: 30,
    fontWeight: Platform.OS === 'web' ? '500' : 'normal',
    letterSpacing: 0.1,
    marginLeft: 2,
    color: '#000000',
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
});
