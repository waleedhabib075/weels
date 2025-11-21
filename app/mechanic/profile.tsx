import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { createThemedStyles, useTheme } from "@/hooks/useTheme";
import {
  getCurrentMechanic,
  Mechanic,
  registerMechanic,
} from "@/utils/mechanicStorage";

const MechanicProfileScreen = () => {
  const { theme } = useTheme();
  const styles = useStyles();
  const router = useRouter();

  const [profile, setProfile] = useState<Partial<Mechanic>>({
    shopName: "Technician Workspace",
    email: "technician@weels.app",
  });

  useEffect(() => {
    const load = async () => {
      const mechanic = await getCurrentMechanic();
      if (mechanic) {
        setProfile(mechanic);
      }
    };
    load();
  }, []);

  const handleChange = (field: keyof Mechanic, value: string) => {
    setProfile((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    // Placeholder: in the future connect to real backend
    router.back();
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Technician Profile</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Shop name</Text>
          <TextInput
            style={styles.input}
            value={profile.shopName}
            onChangeText={(text) => handleChange("shopName", text)}
            placeholder="Your workshop"
            placeholderTextColor="rgba(255,255,255,0.4)"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Email</Text>
          <TextInput
            style={styles.input}
            value={profile.email}
            onChangeText={(text) => handleChange("email", text)}
            placeholderTextColor="rgba(255,255,255,0.4)"
            autoCapitalize="none"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Phone</Text>
          <TextInput
            style={styles.input}
            value={profile.phone}
            onChangeText={(text) => handleChange("phone", text)}
            placeholderTextColor="rgba(255,255,255,0.4)"
            keyboardType="phone-pad"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Services</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            value={profile.services?.join(", ")}
            onChangeText={(text) =>
              handleChange(
                "services",
                text
                  .split(",")
                  .map((item) => item.trim())
                  .filter(Boolean) as any
              )
            }
            placeholder="Brakes, Oil change, Batteries..."
            placeholderTextColor="rgba(255,255,255,0.4)"
            multiline
          />
        </View>

        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>Save profile</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default MechanicProfileScreen;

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
    headerTitle: {
      color: "#fff",
      fontSize: 20,
      fontWeight: "700",
    },
    content: {
      padding: 20,
      gap: 16,
    },
    inputGroup: {
      gap: 6,
    },
    label: {
      color: "rgba(255,255,255,0.7)",
      fontSize: 14,
      fontWeight: "500",
    },
    input: {
      borderRadius: theme.borderRadius.md,
      borderWidth: 1,
      borderColor: "rgba(255,255,255,0.2)",
      paddingHorizontal: 16,
      paddingVertical: 12,
      color: "#fff",
    },
    textArea: {
      minHeight: 80,
      textAlignVertical: "top",
    },
    saveButton: {
      marginTop: 12,
      backgroundColor: "#0f9336",
      paddingVertical: 14,
      borderRadius: theme.borderRadius.md,
      alignItems: "center",
    },
    saveButtonText: {
      color: "#fff",
      fontSize: 16,
      fontWeight: "700",
      textTransform: "uppercase",
    },
  })
);

