import { useRouter } from "expo-router";
import React from "react";
import { Dimensions, Platform, StyleSheet, Text, View } from "react-native";
import { createThemedStyles, useTheme } from "../../hooks/useTheme";
import BackButton from "../components/BackButton";
import CustomButton from "../components/custombutton";

const screenWidth = Dimensions.get("window").width;

export default function RepairScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const styles = useStyles();

  return (
    <View style={styles.container}>
      <BackButton
        text="Back"
        position="bottom-left"
        onPress={() => router.push("/(tabs)/cars")}
      />
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.pageTitle}>REPAIR</Text>
      </View>

      {/* Content */}
      <View style={styles.content}>
        <Text style={styles.title}>Vehicle Services</Text>
        <Text style={styles.description}>
          Get professional repairs and find trusted repair shops for your
          vehicle
        </Text>
        <View style={styles.buttonGroup}>
          <CustomButton
            title="Repair"
            onPress={() => router.push("/RepairServices")}
            icon="build"
            style={styles.buttonHalfWidth}
          />

          <CustomButton
            title="Shops"
            onPress={() => router.push("/RecommendedShops")}
            icon="business"
            style={styles.buttonHalfWidth}
          />
        </View>
      </View>
    </View>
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
      paddingTop: Platform.OS === "ios" ? 100 : 90,
      paddingBottom: 20,
      alignItems: "center",
    },
    pageTitle: {
      fontSize: 28,
      fontWeight: "bold",
      color: "#0f9336",
      textAlign: "center",
      marginBottom: 10,
    },
    content: {
      flex: 1,
      justifyContent: "space-evenly",
      alignItems: "center",
      paddingHorizontal: 32,
      paddingVertical: 100,
      marginBottom: 70,
      marginTop: -100, // move entire content upward
    },
    title: {
      fontSize: 22,
      fontWeight: "600",
      color: "#1a1a1a",
      textAlign: "center",
      lineHeight: 28,
    },
    description: {
      fontSize: 16,
      color: "#4a4a4a",
      textAlign: "center",
      lineHeight: 24,
      paddingHorizontal: 20,
    },
    buttonGroup: {
      width: "100%",
      maxWidth: 400,
      flexDirection: "row",
      justifyContent: "space-between",
      gap: 16,
    },
    buttonHalfWidth: {
      width: "48%",
    },
  })
);
