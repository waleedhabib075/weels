import { Ionicons } from "@expo/vector-icons";
import { zodResolver } from "@hookform/resolvers/zod";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
  Dimensions,
  Image,
  Keyboard,
  Modal,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { z } from "zod";

import SocialIcons from "@/components/SocialIcons";
import { createThemedStyles, useTheme } from "@/hooks/useTheme";
import { getFontStyle } from "@/utils/fontHelper";

const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type LoginForm = z.infer<typeof loginSchema>;

const screenWidth = Dimensions.get("window").width;
const screenHeight = Dimensions.get("window").height;

export default function LoginScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const styles = useStyles();
  const scrollRef = useRef<ScrollView>(null);
  const loginRef = useRef<View>(null);
  const [keyboardVisible, setKeyboardVisible] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  });

  const [showRolePicker, setShowRolePicker] = useState(false);

  const onSubmit = async (_data: LoginForm) => {
    setShowRolePicker(true);
  };

  const handleRoleSelect = (role: "customer" | "technician") => {
    setShowRolePicker(false);
    if (role === "customer") {
      router.replace("/home");
    } else {
      router.replace("/mechanic");
    }
  };

  const handleGuestAccess = () => {
    router.replace("/home"); // Redirect to Home for guest access
  };

  const scrollToLogin = () => {
    loginRef.current?.measureLayout(
      scrollRef.current!.getInnerViewNode(),
      (_x, y) => {
        scrollRef.current?.scrollTo({ y, animated: true });
      }
    );
  };

  useEffect(() => {
    const show = Keyboard.addListener("keyboardDidShow", () =>
      setKeyboardVisible(true)
    );
    const hide = Keyboard.addListener("keyboardDidHide", () =>
      setKeyboardVisible(false)
    );
    return () => {
      show.remove();
      hide.remove();
    };
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.socialIconsContainer}>
        <SocialIcons />
      </View>
      <LinearGradient
        colors={["#000000", "#1a1a1a", "#ffffff"]}
        style={styles.heroContainer}
      >
        <ScrollView
          ref={scrollRef}
          contentContainerStyle={styles.scrollContainer}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag" // Allow screen to scroll when dragging
          scrollEnabled={
            !keyboardVisible || !watch("password") || !watch("email")
          } // Enable scrolling after entering password
        >
          <View style={styles.header}>
            <Text style={styles.logoText}>weels</Text>
          </View>

          {/* Updated hero content section to match home.tsx */}
          <View style={styles.heroContentCentered}>
            <Text style={styles.heroHeadingMobile}>
              Finding and maintaining{"\n"}
              your perfect used car
            </Text>

            <Image
              source={require("../assets/images/homecar.png")}
              style={styles.carImage}
              resizeMode="contain"
            />
          </View>

          <View style={styles.bottomContent} ref={loginRef}>
            {/* <TouchableOpacity
            style={styles.scrollDownButton}
            onPress={scrollToLogin}
          >
            <Text style={styles.scrollDownText}>↓ Login</Text>
          </TouchableOpacity> */}
            <View style={styles.inputsContainer}>
              <Text style={styles.title1}>Email</Text>
              <Controller
                control={control}
                name="email"
                render={({ field }) => (
                  <View style={styles.inputWrapper}>
                    <TextInput
                      style={styles.input}
                      placeholder="Email"
                      keyboardType="email-address"
                      autoCapitalize="none"
                      onChangeText={field.onChange}
                      value={field.value}
                      placeholderTextColor="#000000" // Changed placeholder text color to full black
                    />
                    {errors.email && (
                      <Text style={styles.errorText}>
                        {errors.email.message}
                      </Text>
                    )}
                  </View>
                )}
              />
              <Text style={styles.title1}>Password</Text>
              <Controller
                control={control}
                name="password"
                render={({ field }) => (
                  <View style={styles.inputWrapper}>
                    <TextInput
                      style={styles.input}
                      placeholder="Password"
                      secureTextEntry
                      onChangeText={field.onChange}
                      value={field.value}
                      placeholderTextColor="#000000" // Changed placeholder text color to full black
                    />
                    {errors.password && (
                      <Text style={styles.errorText}>
                        {errors.password.message}
                      </Text>
                    )}
                    <View
                      style={{
                        flexDirection: "row",
                        justifyContent: "space-between",
                        marginTop: theme.spacing.md,
                      }}
                    >
                      <TouchableOpacity
                        onPress={handleGuestAccess}
                        style={styles.guestButton}
                      >
                        <Text style={styles.guestText}>Scroll as Guest</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        onPress={() => router.push("/forgotpass")}
                        style={styles.forgotPasswordButton}
                      >
                        <Text style={styles.forgotPasswordText}>
                          Forgot Password?
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                )}
              />
            </View>

            <View style={styles.buttonsContainer}>
              <TouchableOpacity
                onPress={handleSubmit(onSubmit)}
                style={styles.loginButton}
              >
                <Text style={styles.loginButtonText}>Login</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => router.push("/contactInformation")}
                style={styles.signupButton}
              >
                <Text style={styles.signupButtonText}>Sign up</Text>
              </TouchableOpacity>
            </View>

            {/* <View style={styles.mechanicCard}>
              <Text style={styles.mechanicTitle}>Mechanic Partners</Text>
              <Text style={styles.mechanicSubtitle}>
                Access the dedicated portal to manage repairs, quotes, and shop
                visibility.
              </Text>
              <TouchableOpacity
                style={[
                  styles.mechanicButton,
                  styles.mechanicButtonPrimary,
                  { marginTop: theme.spacing.sm },
                ]}
                onPress={() => router.push("/mechanic/signup")}
              >
                <Text style={styles.mechanicButtonPrimaryText}>
                  Register your shop
                </Text>
              </TouchableOpacity>
            </View> */}
          </View>
        </ScrollView>
      </LinearGradient>
      <Modal
        visible={showRolePicker}
        transparent
        animationType="fade"
        onRequestClose={() => setShowRolePicker(false)}
      >
        <View style={styles.roleModalOverlay}>
          <View style={styles.roleModal}>
            <Text style={styles.roleTitle}>Continue as</Text>
            <Text style={styles.roleSubtitle}>
              Pick the workspace you need right now.
            </Text>
            <TouchableOpacity
              style={[
                styles.roleButton,
                styles.rolePrimary,
                styles.roleButtonCompact,
              ]}
              onPress={() => handleRoleSelect("customer")}
            >
              <Ionicons name="car-sport-outline" size={18} color="#fff" />
              <Text style={styles.roleButtonText}>CUSTOMER</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.roleButton,
                styles.roleSecondary,
                styles.roleButtonCompact,
              ]}
              onPress={() => handleRoleSelect("technician")}
            >
              <Ionicons name="construct-outline" size={18} color="#fff" />
              <Text style={styles.roleButtonText}>TECHNICIAN</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.roleCancel}
              onPress={() => setShowRolePicker(false)}
            >
              <Text style={styles.roleCancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const useStyles = createThemedStyles((theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: "#000",
    },
    scrollContainer: {
      paddingBottom: 80,
      minHeight: screenHeight, // Ensure full screen height
    },
    header: {
      marginTop: screenHeight * 0.05,
      flexDirection: "row",
      justifyContent: "flex-start",
      alignItems: "flex-start",
      paddingHorizontal: screenWidth * 0.05,
    },
    logoText: {
      fontSize: theme.typography.fontSize.lg,
      ...getFontStyle("Montserrat", "500"),
    },
    heroContainer: {
      flex: 1,
    },
    // Updated to match home.tsx styling but with better positioning
    heroContentCentered: {
      justifyContent: "center",
      alignItems: "center",
      paddingHorizontal: 20,
      marginTop: screenHeight * 0.08, // More space below social icons
      marginBottom: 115, // Space above scroll button
    },
    // Updated to match home.tsx text styling
    heroHeadingMobile: {
      fontSize: 24, // Increased font size to match home.tsx
      fontWeight: "500",
      textAlign: "left",
      color: "white",
      lineHeight: 30,
      marginBottom: 20,
    },
    title1: {
      fontSize: 16,
      ...getFontStyle("Montserrat", "500"),
      lineHeight: 15,
      marginBottom: theme.spacing.sm,
      color: "#000000", // Change all other text to full black
    },
    // Updated car image styling to match home.tsx but smaller to fit screen
    carImage: {
      width: screenWidth * 0.9, // Slightly smaller than home
      height: 300, // Reduced height to fit better
      marginVertical: 20,
    },
    scrollDownButton: {
      alignSelf: "center",
      marginVertical: 15, // Reduced margin
      marginBottom: 20,
    },
    scrollDownText: {
      color: "#000000", // Change all other text to full black
      fontSize: theme.typography.fontSize.lg,
      textDecorationLine: "underline",
      ...getFontStyle("Montserrat", "600"),
    },
    bottomContent: {
      paddingHorizontal: screenWidth * 0.09,
      paddingBottom: screenHeight * 0.1,
      bottom: "10%",
    },
    inputsContainer: {
      marginBottom: theme.spacing.md,
    },
    inputWrapper: {
      marginBottom: theme.spacing.sm,
    },
    input: {
      width: "100%",
      height: 40, // Reduced height for thinner input boxes
      borderRadius: theme.borderRadius.md,
      paddingHorizontal: theme.spacing.lg,
      backgroundColor: "#FFFFFF",
      fontSize: theme.typography.fontSize.sm,
      color: "#000000",
      borderWidth: 1,
      borderColor: "#ccc",
      ...getFontStyle("Montserrat", "400"),
    },
    errorText: {
      color: theme.colors.error,
      fontSize: theme.typography.fontSize.xs,
      marginTop: 2,
      ...getFontStyle("Montserrat", "400"),
    },
    guestButton: {
      marginTop: theme.spacing.md,
      alignItems: "flex-start",
    },
    guestText: {
      color: "#000000", // Change all other text to full black
      fontSize: theme.typography.fontSize.sm,
      textDecorationLine: "underline",
      ...getFontStyle("Montserrat", "700"),
      textTransform: "uppercase",
    },

    forgotPasswordButton: {
      alignSelf: "flex-end",
      marginTop: theme.spacing.xs,
    },
    forgotPasswordText: {
      color: "#000000", // Change all other text to full black
      fontSize: theme.typography.fontSize.xs,
      ...getFontStyle("Montserrat", "700"),
      textTransform: "uppercase",
    },
    buttonsContainer: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: theme.spacing.lg,
    },
    loginButton: {
      flex: 1,
      height: 40,
      backgroundColor: "#0f9336",
      padding: theme.spacing.sm,
      borderRadius: theme.borderRadius.md,
      alignItems: "center",
      marginRight: theme.spacing.sm,
    },
    loginButtonText: {
      fontSize: theme.typography.fontSize.md,
      ...getFontStyle("Montserrat", "700"),
      textTransform: "uppercase",
    },
    signupButton: {
      flex: 1,
      backgroundColor: theme.colors.grey,
      height: 40,
      padding: theme.spacing.sm,
      borderRadius: theme.borderRadius.md,
      alignItems: "center",
      marginLeft: theme.spacing.sm,
    },
    signupButtonText: {
      fontSize: theme.typography.fontSize.md,
      color: "#000000", // Change all other text to full black
      ...getFontStyle("Montserrat", "700"),
      textTransform: "uppercase",
    },
    socialIconsContainer: {
      position: "absolute",
      top: screenHeight * 0.03, // Lowered position for better visibility
      left: 0,
      right: 0,
      zIndex: 10,
      paddingTop: 10,
      backgroundColor: "#000", // Optional: to match the header bg
      alignItems: "center",
    },
    mechanicCard: {
      marginTop: theme.spacing.lg,
      padding: theme.spacing.lg,
      borderRadius: theme.borderRadius.lg,
      backgroundColor: "#101010",
      borderWidth: 1,
      borderColor: "rgba(255,255,255,0.12)",
    },
    mechanicTitle: {
      color: "#fff",
      fontSize: 18,
      ...getFontStyle("Montserrat", "700"),
      marginBottom: theme.spacing.xs,
    },
    mechanicSubtitle: {
      color: "rgba(255,255,255,0.8)",
      fontSize: 13,
      ...getFontStyle("Montserrat", "400"),
      marginBottom: theme.spacing.md,
    },
    mechanicButtons: {
      flexDirection: "row",
      gap: theme.spacing.sm,
    },
    mechanicButton: {
      flex: 1,
      paddingVertical: theme.spacing.sm,
      borderRadius: theme.borderRadius.md,
      alignItems: "center",
      justifyContent: "center",
    },
    mechanicButtonPrimary: {
      backgroundColor: "#0f9336",
    },
    mechanicButtonSecondary: {
      borderWidth: 1,
      borderColor: "rgba(255,255,255,0.3)",
    },
    mechanicButtonPrimaryText: {
      color: "#fff",
      fontSize: theme.typography.fontSize.sm,
      ...getFontStyle("Montserrat", "700"),
      textTransform: "uppercase",
    },
    mechanicButtonSecondaryText: {
      color: "#fff",
      fontSize: theme.typography.fontSize.sm,
      ...getFontStyle("Montserrat", "600"),
      textTransform: "uppercase",
    },
    roleModalOverlay: {
      flex: 1,
      backgroundColor: "rgba(0,0,0,0.5)",
      justifyContent: "center",
      alignItems: "center",
      padding: 24,
    },
    roleModal: {
      width: "100%",
      backgroundColor: "#fff",
      borderRadius: 20,
      padding: 20,
      borderWidth: 1,
      borderColor: "#ccc",
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 5,
    },
    roleTitle: {
      fontSize: 20,
      fontWeight: "700",
      alignSelf: "center",
      color: "#0f9336",
    },
    roleSubtitle: {
      color: "#black",
      alignSelf: "center",

      marginTop: 4,
      marginBottom: 16,
      fontSize: 14,
    },
    roleButtonsRow: {
      marginTop: 12,
    },
    roleButton: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 10,
      borderRadius: 16,
      paddingVertical: 14,
      borderWidth: 1,
    },
    roleButtonCompact: {
      alignSelf: "center",
      width: "60%",
      marginTop: 10,
    },
    rolePrimary: {
      backgroundColor: "#0f9336",
      borderColor: "transparent",
    },
    roleSecondary: {
      borderColor: "rgba(255,255,255,0.15)",
      backgroundColor: "#0f9336",
    },
    roleButtonText: {
      color: "#fff",
      fontSize: 16,
      letterSpacing: 1.5,
      ...getFontStyle("Montserrat", "600"),
    },
    roleCancel: {
      marginTop: 16,
      alignItems: "center",
      paddingVertical: 8,
      paddingHorizontal: 16,
    },
    roleCancelText: {
      color: "#666",
      fontSize: 14,
      ...getFontStyle("Montserrat", "600"),
    },
  })
);
