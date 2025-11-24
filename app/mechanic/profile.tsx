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
import { getFontStyle } from "@/utils/fontHelper";
import { getCurrentMechanic, Mechanic } from "@/utils/mechanicStorage";
import BackButton from "../components/BackButton";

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
        {/* <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={24} color="#000" />
        </TouchableOpacity> */}
        <Text style={styles.headerTitle}>TECHNICIAN PROFILE</Text>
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
            placeholderTextColor="#999"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Email</Text>
          <TextInput
            style={styles.input}
            value={profile.email}
            onChangeText={(text) => handleChange("email", text)}
            placeholderTextColor="#999"
            autoCapitalize="none"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Phone</Text>
          <TextInput
            style={styles.input}
            value={profile.phone}
            onChangeText={(text) => handleChange("phone", text)}
            placeholderTextColor="#999"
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
            placeholderTextColor="#999"
            multiline
          />
        </View>

        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Ionicons name="checkmark" size={20} color="#fff" />
          <Text style={styles.saveButtonText}>Save</Text>
        </TouchableOpacity>
      </ScrollView>
      <BackButton
        text="Back"
        position="bottom-left"
        onPress={() => router.push("/mechanic")}
      />
    </SafeAreaView>
  );
};

export default MechanicProfileScreen;

const useStyles = createThemedStyles((theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: "#fff",
      marginTop: 35,
    },
    header: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingHorizontal: 20,
      paddingTop: 30,
      paddingBottom: 20,
    },
    headerTitle: {
      color: "#0f9336",
      fontSize: 20,
      ...getFontStyle("Montserrat", "700"),
    },
    content: {
      padding: 20,
      gap: 20,
    },
    inputGroup: {
      gap: 6,
    },
    label: {
      color: "#000",
      fontSize: 14,
      ...getFontStyle("Montserrat", "500"),
    },
    input: {
      borderRadius: theme.borderRadius.md,
      borderWidth: 1,
      borderColor: "#ccc",
      paddingHorizontal: 16,
      paddingVertical: 12,
      color: "#000",
      backgroundColor: "#fff",
      ...getFontStyle("Montserrat", "400"),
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
      flexDirection: "row",
      justifyContent: "center",
      gap: 8,
      width: "50%",
      alignSelf: "center",
    },
    saveButtonText: {
      color: "#fff",
      fontSize: 16,
      ...getFontStyle("Montserrat", "700"),
      textTransform: "uppercase",
    },
  })
);
