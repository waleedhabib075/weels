import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { useRouter } from "expo-router";
import React, { useCallback, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { createThemedStyles, useTheme } from "@/hooks/useTheme";
import {
  getCurrentMechanic,
  loginMechanic,
} from "@/utils/mechanicStorage";

const MechanicLoginScreen = () => {
  const { theme } = useTheme();
  const styles = useStyles();
  const router = useRouter();
  const navigation = useNavigation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  useFocusEffect(
    useCallback(() => {
      const checkSession = async () => {
        const mechanic = await getCurrentMechanic();
        if (mechanic) {
          router.replace("/mechanic");
        }
      };
      checkSession();
    }, [router])
  );

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Missing fields", "Enter email and password to continue.");
      return;
    }

    try {
      setLoading(true);
      const mechanic = await loginMechanic(email.trim(), password.trim());
      if (!mechanic) {
        Alert.alert("Invalid credentials", "Please check your details.");
        return;
      }
      router.replace("/mechanic");
    } catch (error) {
      Alert.alert("Login failed", "Unable to sign you in right now.");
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
        <Text style={styles.title}>Mechanic Portal</Text>
        <TouchableOpacity
          style={styles.headerButton}
          onPress={() => router.push("/mechanic/signup")}
        >
          <Text style={styles.headerButtonText}>Sign up</Text>
          <Ionicons name="chevron-forward" size={20} color="#fff" />
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <Text style={styles.label}>Business email</Text>
        <TextInput
          style={styles.input}
          placeholder="workshop@email.com"
          placeholderTextColor="rgba(255,255,255,0.4)"
          autoCapitalize="none"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />

        <Text style={styles.label}>Password</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter password"
          placeholderTextColor="rgba(255,255,255,0.4)"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity
          style={[styles.loginButton, loading && styles.loginButtonDisabled]}
          onPress={handleLogin}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.loginButtonText}>Sign in</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => router.push("/mechanic/signup")}
        >
          <Text style={styles.secondaryButtonText}>
            Need an account? Sign up →
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default MechanicLoginScreen;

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
    content: {
      flex: 1,
      padding: 20,
      gap: 14,
    },
    label: {
      color: "#fff",
      fontSize: 14,
      fontWeight: "500",
    },
    input: {
      width: "100%",
      borderRadius: theme.borderRadius.md,
      borderWidth: 1,
      borderColor: "rgba(255,255,255,0.25)",
      paddingHorizontal: 16,
      paddingVertical: 12,
      color: "#fff",
    },
    loginButton: {
      marginTop: 12,
      backgroundColor: "#0f9336",
      paddingVertical: 14,
      borderRadius: theme.borderRadius.md,
      alignItems: "center",
    },
    loginButtonDisabled: {
      opacity: 0.6,
    },
    loginButtonText: {
      color: "#fff",
      fontSize: 16,
      fontWeight: "700",
      textTransform: "uppercase",
    },
    secondaryButton: {
      marginTop: 10,
      alignItems: "center",
    },
    secondaryButtonText: {
      color: "rgba(255,255,255,0.7)",
      fontWeight: "500",
    },
  })
);

