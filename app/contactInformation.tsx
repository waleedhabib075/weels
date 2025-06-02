import { Ionicons } from "@expo/vector-icons";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { z } from "zod";

import { getFontStyle } from "@/utils/fontHelper";
import { createThemedStyles, useTheme } from "../hooks/useTheme";

const contactSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  mobilePhone: z.string().min(10, "Valid phone number is required"),
  email: z.string().email("Valid email is required"),
  streetAddress: z.string().min(1, "Street address is required"),
  city: z.string().min(1, "City is required"),
  state: z.string().min(1, "State is required"),
  zipCode: z.string().min(5, "Valid zip code is required"),
});

type ContactForm = z.infer<typeof contactSchema>;

export default function ContactInfoScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const styles = useStyles();
  const [isFormComplete, setIsFormComplete] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors, isValid },
    watch,
  } = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
    mode: "onChange",
    defaultValues: {
      firstName: "",
      lastName: "",
      mobilePhone: "",
      email: "",
      streetAddress: "",
      city: "",
      state: "",
      zipCode: "",
    },
  });

  const formValues = watch();

  useEffect(() => {
    const allFieldsFilled = Object.values(formValues).every(
      (value) => value.trim() !== ""
    );
    setIsFormComplete(allFieldsFilled && isValid);
  }, [formValues, isValid]);

  const onSubmit = (data: ContactForm) => {
    console.log("Form data:", data);
    router.push("/premiumPlan");
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.keyboardAvoid}
      >
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => {
              if (router.canGoBack()) {
                router.back();
              } else {
                router.push("/");
              }
            }}
            style={styles.headerButton}
          >
            <Ionicons name="arrow-back" size={24} color="black" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.headerButton}>
            <Ionicons name="notifications-outline" size={24} color="black" />
          </TouchableOpacity>
        </View>

        <Text style={styles.title}>Provide your details</Text>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
          style={styles.scrollView}
        >
          <View style={styles.formContainer}>
            <View style={styles.inputContainer}>
              <Text style={styles.label}>First Name</Text>
              <Controller
                control={control}
                name="firstName"
                render={({ field: { onChange, value } }) => (
                  <TextInput
                    style={styles.input}
                    placeholder="First Name"
                    onChangeText={onChange}
                    value={value}
                  />
                )}
              />
              {errors.firstName && (
                <Text style={styles.errorText}>{errors.firstName.message}</Text>
              )}
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Last Name</Text>
              <Controller
                control={control}
                name="lastName"
                render={({ field: { onChange, value } }) => (
                  <TextInput
                    style={styles.input}
                    placeholder="Last Name"
                    onChangeText={onChange}
                    value={value}
                  />
                )}
              />
              {errors.lastName && (
                <Text style={styles.errorText}>{errors.lastName.message}</Text>
              )}
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Mobile Phone</Text>
              <Controller
                control={control}
                name="mobilePhone"
                render={({ field: { onChange, value } }) => (
                  <TextInput
                    style={styles.input}
                    placeholder="Mobile Phone"
                    keyboardType="phone-pad"
                    onChangeText={onChange}
                    value={value}
                  />
                )}
              />
              {errors.mobilePhone && (
                <Text style={styles.errorText}>
                  {errors.mobilePhone.message}
                </Text>
              )}
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Email</Text>
              <Controller
                control={control}
                name="email"
                render={({ field: { onChange, value } }) => (
                  <TextInput
                    style={styles.input}
                    placeholder="Email"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    onChangeText={onChange}
                    value={value}
                  />
                )}
              />
              {errors.email && (
                <Text style={styles.errorText}>{errors.email.message}</Text>
              )}
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Street Address</Text>
              <Controller
                control={control}
                name="streetAddress"
                render={({ field: { onChange, value } }) => (
                  <TextInput
                    style={styles.input}
                    placeholder="Street Address"
                    onChangeText={onChange}
                    value={value}
                  />
                )}
              />
              {errors.streetAddress && (
                <Text style={styles.errorText}>
                  {errors.streetAddress.message}
                </Text>
              )}
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>City</Text>
              <Controller
                control={control}
                name="city"
                render={({ field: { onChange, value } }) => (
                  <TextInput
                    style={styles.input}
                    placeholder="City"
                    onChangeText={onChange}
                    value={value}
                  />
                )}
              />
              {errors.city && (
                <Text style={styles.errorText}>{errors.city.message}</Text>
              )}
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>State</Text>
              <Controller
                control={control}
                name="state"
                render={({ field: { onChange, value } }) => (
                  <TextInput
                    style={styles.input}
                    placeholder="State"
                    onChangeText={onChange}
                    value={value}
                  />
                )}
              />
              {errors.state && (
                <Text style={styles.errorText}>{errors.state.message}</Text>
              )}
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>ZIP Code</Text>
              <Controller
                control={control}
                name="zipCode"
                render={({ field: { onChange, value } }) => (
                  <TextInput
                    style={styles.input}
                    placeholder="ZIP Code"
                    keyboardType="number-pad"
                    onChangeText={onChange}
                    value={value}
                    maxLength={10}
                  />
                )}
              />
              {errors.zipCode && (
                <Text style={styles.errorText}>{errors.zipCode.message}</Text>
              )}
            </View>
          </View>
        </ScrollView>

        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.nextButton}
            onPress={handleSubmit(onSubmit)}
          >
            <Text style={styles.nextButtonText}>Next</Text>
          </TouchableOpacity>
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
    keyboardAvoid: {
      flex: 1,
      display: "flex",
      flexDirection: "column",
    },
    header: {
      marginTop: Platform.OS === "android" ? 30 : 0,
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingTop: theme.spacing.md,
      paddingBottom: theme.spacing.md,
      paddingHorizontal: theme.spacing.lg,
      backgroundColor: theme.colors.background,
      zIndex: 10,
    },
    headerButton: {
      padding: theme.spacing.xs,
    },
    title: {
      fontSize: theme.typography.fontSize.xxl,
      ...getFontStyle("Montserrat", "500"),
      marginBottom: theme.spacing.lg,
      paddingHorizontal: theme.spacing.lg,
    },
    scrollView: {
      flex: 1,
    },
    scrollContent: {
      paddingHorizontal: theme.spacing.lg,
      paddingBottom: theme.spacing.md,
    },
    formContainer: {
      width: "100%",
    },
    inputContainer: {
      marginBottom: theme.spacing.lg,
    },
    label: {
      ...getFontStyle("Montserrat", "400"),
      fontSize: theme.typography.fontSize.md,
      color: theme.colors.text.secondary,
      marginBottom: 5,
    },
    input: {
      width: "100%",
      height: 45,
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
    buttonContainer: {
      paddingHorizontal: theme.spacing.lg,
      paddingTop: theme.spacing.md,
      backgroundColor: theme.colors.backgroud,
      marginBottom: Platform.OS === "android" ? 10 : 0,
    },
    nextButton: {
      backgroundColor: theme.colors.primary,
      borderRadius: theme.borderRadius.md,
      paddingHorizontal: theme.components.button.paddingHorizontal,
      height: theme.components.button.height,
      alignItems: "center",
      justifyContent: "center",
      width: "100%",
    },
    nextButtonText: {
      color: theme.colors.text.inverse,
      fontSize: theme.typography.fontSize.md,
      ...getFontStyle("Montserrat", "600"),
    },
  })
);
