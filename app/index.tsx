import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
  Dimensions,
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { z } from "zod";

import { getFontStyle } from "@/utils/fontHelper";
import { createThemedStyles, useTheme } from "../hooks/useTheme";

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
  const [keyboardVisible, setKeyboardVisible] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginForm) => {
    router.replace("/deals");
  };

  const handleGuestAccess = () => {
    router.replace("/deals");
  };

  // Replace getValues with watch to observe field values
  const emailValue = watch("email");
  const passwordValue = watch("password");

  useEffect(() => {
    console.log("Email field value:", emailValue);
    console.log("Password field value:", passwordValue);
  }, [emailValue, passwordValue]);

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      "keyboardDidShow",
      () => {
        setKeyboardVisible(true);
      }
    );
    const keyboardDidHideListener = Keyboard.addListener(
      "keyboardDidHide",
      () => {
        setKeyboardVisible(false);
      }
    );

    return () => {
      keyboardDidHideListener.remove();
      keyboardDidShowListener.remove();
    };
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Image
          source={require("../assets/images/weelzLogo.png")}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.logoText}>weels</Text>
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
        keyboardVerticalOffset={Platform.OS === "ios" ? 60 : 0}
      >
        <View style={styles.mainContent}>
          <Text style={styles.title}>
            Searching, buying and maintaining your perfect used car
          </Text>
          <Image
            source={require("../assets/images/lamboo.png")}
            style={styles.carImage}
            resizeMode="contain"
          />
        </View>

        <View style={styles.bottomContent}>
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
                    placeholderTextColor={theme.colors.text.light}
                  />
                  {errors.email && (
                    <Text style={styles.errorText}>{errors.email.message}</Text>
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
                    placeholderTextColor={theme.colors.text.light}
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
                      onPress={() => router.push("/deals")}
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

          <View style={styles.dividerContainer}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>OR</Text>
            <View style={styles.dividerLine} />
          </View>

          <View style={styles.socialButtonsContainer}>
            <TouchableOpacity
              style={[styles.socialButton, { marginRight: theme.spacing.sm }]}
            >
              <Image
                source={require("../assets/images/google.png")}
                style={styles.socialLogo}
                resizeMode="contain"
              />
              <Text style={styles.socialButtonText}>Login with Google</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.socialButton, { marginLeft: theme.spacing.sm }]}
            >
              <Image
                source={require("../assets/images/apple.png")}
                style={styles.socialLogo}
                resizeMode="contain"
              />
              <Text style={styles.socialButtonText}>Login with Apple</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const useStyles = createThemedStyles((theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    header: {
      marginTop: screenHeight * 0.05, // Dynamic top margin
      flexDirection: "row",
      justifyContent: "flex-start", // Align logo to the left
      alignItems: "flex-start", // Align logo to the top
      maxHeight: screenHeight * 0.1, // Dynamic max height
      paddingHorizontal: screenWidth * 0.05, // Dynamic horizontal padding
      gap: screenWidth * 0.02, // Dynamic gap
    },
    logo: {
      width: screenWidth * 0.08, // Dynamic width based on screen size
      height: screenWidth * 0.08, // Dynamic height based on screen size
    },
    logoText: {
      fontSize: theme.typography.fontSize.lg,
      ...getFontStyle("Montserrat", "500"),
    },
    mainContent: {
      flex: 1.5,
      justifyContent: "center",
      alignItems: "center",
      paddingHorizontal: screenWidth * 0.05, // Dynamic horizontal padding
      paddingTop: screenHeight * 0.05, // Adjusted top padding for balance
      marginBottom: screenHeight * 0.05, // Adjusted bottom margin for balance
    },
    title: {
      fontSize: theme.typography.fontSize.xxl,
      ...getFontStyle("Montserrat", "500"),
      lineHeight: 30,
      marginBottom: theme.spacing.md,
      color: theme.colors.text.primary, // Added color property for clarity
    },
    title1: {
      fontSize: theme.typography.fontSize.sm,
      ...getFontStyle("Montserrat", "500"),
      lineHeight: 15,
      marginBottom: theme.spacing.md,
    },
    carImage: {
      width: "100%",
      height: 200,
      marginBottom: theme.spacing.lg,
    },
    bottomContent: {
      flex: 2,
      justifyContent: "flex-end",
      paddingHorizontal: screenWidth * 0.05, // Dynamic horizontal padding
      paddingBottom: screenHeight * 0.05, // Adjusted bottom padding for balance
    },
    inputsContainer: {
      marginBottom: theme.spacing.md,
    },
    inputWrapper: {
      marginBottom: theme.spacing.sm,
    },
    input: {
      width: "100%",
      height: 40,
      borderRadius: theme.borderRadius.md,
      paddingHorizontal: theme.spacing.lg,
      backgroundColor: "white",
      fontSize: theme.typography.fontSize.sm,
      color: theme.colors.text.primary,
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
      justifyContent: "center",
    },
    guestText: {
      color: theme.colors.text.secondary,
      fontSize: theme.typography.fontSize.sm,
      textDecorationLine: "underline",
      ...getFontStyle("Montserrat", "500"),
    },
    forgotPasswordButton: {
      alignSelf: "flex-end",
      marginTop: theme.spacing.xs,
    },
    forgotPasswordText: {
      color: theme.colors.text.secondary,
      fontSize: theme.typography.fontSize.xs,
      ...getFontStyle("Montserrat", "400"),
    },
    buttonsContainer: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: theme.spacing.lg,
    },
    loginButton: {
      flex: 1,
      height: 40,
      backgroundColor: theme.colors.primary,
      padding: theme.spacing.sm,
      borderRadius: theme.borderRadius.md,
      alignItems: "center",
      marginRight: theme.spacing.sm,
    },
    loginButtonText: {
      color: "#FFFFFF",
      fontSize: theme.typography.fontSize.md,
      ...getFontStyle("Montserrat", "600"),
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
      ...getFontStyle("Montserrat", "600"),
    },
    dividerContainer: {
      flexDirection: "row",
      alignItems: "center",
      marginVertical: theme.spacing.lg,
    },
    dividerLine: {
      flex: 1,
      height: 1,
      backgroundColor: theme.colors.border,
    },
    dividerText: {
      width: 50,
      textAlign: "center",
      color: theme.colors.text.secondary,
      fontSize: theme.typography.fontSize.sm,
      ...getFontStyle("Montserrat", "500"),
    },
    socialButtonsContainer: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginTop: theme.spacing.md,
    },
    socialButton: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      height: 40,
      borderRadius: theme.borderRadius.md,
      borderWidth: 1,
      borderColor: theme.colors.border,
      paddingHorizontal: theme.spacing.sm,
      backgroundColor: theme.colors.background,
      flex: 1,
    },
    socialLogo: {
      width: 20,
      height: 20,
      marginRight: theme.spacing.sm,
    },
    socialButtonText: {
      fontSize: theme.typography.fontSize.xxs,
      ...getFontStyle("Montserrat", "500"),
      color: theme.colors.text.primary,
    },
  })
);
