import { getFontStyle } from "@/utils/fontHelper";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { createThemedStyles, useTheme } from "../hooks/useTheme";
import BackButton from "./components/BackButton";
import CustomButton from "./components/custombutton";

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const styles = useStyles();
  const [email, setEmail] = useState("");

  const handleSendResetLink = () => {
    // Handle password reset logic here
    console.log("Sending reset link to:", email);
    // You can add your password reset logic here
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.pageTitle}>FORGOT PASSWORD</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.titleContainer}>
          <Text style={styles.title}>Reset Your Password</Text>
        </View>
        <Text style={styles.description}>
          Enter your email address and we'll send you a link to reset your
          password.
        </Text>

        <View style={styles.formContainer}>
          <Text style={styles.formLabel}>Email Address</Text>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.textInput}
              placeholder="Enter your email"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
              placeholderTextColor="#999"
            />
          </View>

          <CustomButton
            title="Send"
            onPress={handleSendResetLink}
            icon="mail"
            style={styles.resetButton}
          />
        </View>
      </View>

      <BackButton
        text="Back"
        position="bottom-left"
        onPress={() => {
          console.log("ForgotPass: Navigating to login");
          router.replace("/");
        }}
      />
    </SafeAreaView>
  );
}

const useStyles = createThemedStyles((theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: "#f8f9fa",
      justifyContent: "flex-start",
    },
    header: {
      paddingTop: Platform.OS === "ios" ? 140 : 130,
      alignItems: "center",
    },
    pageTitle: {
      fontSize: 28,
      fontWeight: "bold",
      color: "#2C4EEE",
      textAlign: "center",
      marginBottom: 60,
    },
    content: {
      flex: 1,
      alignItems: "flex-start",
      paddingHorizontal: 32,
      paddingTop: 60,
    },
    titleContainer: {
      alignItems: "center",
      width: "100%",
      marginBottom: 60,
    },
    title: {
      fontSize: 22,
      fontWeight: "600",
      color: "#1a1a1a",
      textAlign: "center",
      lineHeight: 28,
      marginBottom: 0,
    },
    description: {
      fontSize: 16,
      color: "#4a4a4a",
      textAlign: "left",
      lineHeight: 24,
      paddingHorizontal: 0,
      marginBottom: 60,
    },
    formContainer: {
      width: "100%",
      maxWidth: 400,
      alignItems: "flex-start",
      marginBottom: 60,
    },
    formLabel: {
      ...getFontStyle("Montserrat", "400"),
      fontSize: theme.typography.fontSize.md,
      color: theme.colors.text.secondary,
      marginBottom: 20,
      alignSelf: "flex-start",
    },
    inputWrapper: {
      width: "100%",
      marginBottom: 60,
    },
    textInput: {
      width: "100%",
      height: 50,
      borderRadius: theme.borderRadius.md,
      paddingHorizontal: theme.spacing.lg,
      backgroundColor: "white",
      fontSize: theme.typography.fontSize.md,
      color: theme.colors.text.primary,
      borderWidth: 1,
      borderColor: "#e0e0e0",
      ...getFontStyle("Montserrat", "normal"),
    },
    resetButton: {
      width: "auto",
      minWidth: 120,
      alignSelf: "center",
      marginTop: 0,
    },
  })
);
