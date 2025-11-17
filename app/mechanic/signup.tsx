import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { createThemedStyles, useTheme } from "@/hooks/useTheme";
import { registerMechanic } from "@/utils/mechanicStorage";

const MechanicSignupScreen = () => {
  const { theme } = useTheme();
  const styles = useStyles();
  const router = useRouter();
  const navigation = useNavigation();

  const [shopName, setShopName] = useState("");
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [services, setServices] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async () => {
    if (!shopName || !contactName || !email || !phone || !password) {
      Alert.alert("Missing information", "Please fill out every field.");
      return;
    }

    try {
      setLoading(true);
      await registerMechanic({
        shopName: shopName.trim(),
        contactName: contactName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        password,
        services: services
          ? services
              .split(",")
              .map((service) => service.trim())
              .filter(Boolean)
          : [],
      });

      Alert.alert(
        "Application received",
        "We will verify your workshop shortly."
      );
      router.replace("/mechanic/login");
    } catch (error: any) {
      Alert.alert("Unable to sign up", error?.message || "Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.headerButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="chevron-back" size={24} color="#fff" />
          <Text style={styles.headerButtonText}>Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Join as Mechanic</Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.fieldLabel}>Workshop / garage name</Text>
        <TextInput
          style={styles.input}
          placeholder="Apex Auto Works"
          placeholderTextColor="rgba(255,255,255,0.4)"
          value={shopName}
          onChangeText={setShopName}
        />

        <Text style={styles.fieldLabel}>Primary contact</Text>
        <TextInput
          style={styles.input}
          placeholder="Full name"
          placeholderTextColor="rgba(255,255,255,0.4)"
          value={contactName}
          onChangeText={setContactName}
        />

        <Text style={styles.fieldLabel}>Business email</Text>
        <TextInput
          style={styles.input}
          placeholder="workshop@email.com"
          placeholderTextColor="rgba(255,255,255,0.4)"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />

        <Text style={styles.fieldLabel}>Phone</Text>
        <TextInput
          style={styles.input}
          placeholder="+1 555 000 0000"
          placeholderTextColor="rgba(255,255,255,0.4)"
          keyboardType="phone-pad"
          value={phone}
          onChangeText={setPhone}
        />

        <Text style={styles.fieldLabel}>Services (comma separated)</Text>
        <TextInput
          style={styles.input}
          placeholder="Brakes, Oil change, Diagnostics"
          placeholderTextColor="rgba(255,255,255,0.4)"
          value={services}
          onChangeText={setServices}
        />

        <Text style={styles.fieldLabel}>Password</Text>
        <TextInput
          style={styles.input}
          placeholder="Create password"
          placeholderTextColor="rgba(255,255,255,0.4)"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity
          style={[
            styles.signupButton,
            loading && { opacity: 0.7, pointerEvents: "none" as const },
          ]}
          onPress={handleSignup}
          disabled={loading}
        >
          <Text style={styles.signupButtonText}>
            {loading ? "Submitting..." : "Submit application"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => router.push("/mechanic/login")}
        >
          <Text style={styles.secondaryButtonText}>
            Already registered? Sign in →
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default MechanicSignupScreen;

const useStyles = createThemedStyles((theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: "#050505",
    },
    header: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingHorizontal: 20,
      paddingTop: 30,
      paddingBottom: 10,
    },
    headerButton: {
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
    },
    headerButtonText: {
      color: "#fff",
      fontWeight: "600",
    },
    title: {
      color: "#fff",
      fontSize: 20,
      fontWeight: "700",
    },
    scroll: {
      flex: 1,
    },
    content: {
      padding: 20,
      gap: 14,
    },
    fieldLabel: {
      color: "#fff",
      fontSize: 14,
      fontWeight: "500",
    },
    input: {
      width: "100%",
      borderRadius: theme.borderRadius.md,
      borderWidth: 1,
      borderColor: "rgba(255,255,255,0.2)",
      paddingHorizontal: 16,
      paddingVertical: 12,
      color: "#fff",
    },
    signupButton: {
      marginTop: 12,
      backgroundColor: "#0f9336",
      paddingVertical: 16,
      borderRadius: theme.borderRadius.md,
      alignItems: "center",
    },
    signupButtonText: {
      color: "#fff",
      fontSize: 16,
      fontWeight: "700",
      textTransform: "uppercase",
    },
    secondaryButton: {
      marginTop: 16,
      alignItems: "center",
    },
    secondaryButtonText: {
      color: "rgba(255,255,255,0.7)",
      fontWeight: "500",
    },
  })
);

