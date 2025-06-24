import { getFontStyle } from "@/utils/fontHelper";
import { useRouter } from "expo-router";
import React from "react";
import {
  Dimensions,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { createThemedStyles, useTheme } from "../../hooks/useTheme";

const screenWidth = Dimensions.get("window").width;
const screenHeight = Dimensions.get("window").height;

export default function RepairScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const styles = useStyles();

  return (
    <View style={styles.container}>
      {/* Top Box */}
      <View style={styles.mainBox}>
        <Text style={styles.mainTitle}>Repairs</Text>
      </View>

      {/* Sub-boxes */}
      <View style={styles.subContainer}>
        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push("/RepairServices")}
        >
          <Text style={styles.buttonText}>Repairs</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push("/RecommendedShops")}
        >
          <Text style={styles.buttonText}>Repair Shops</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const useStyles = createThemedStyles((theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: "#fff",
      paddingTop: screenHeight * 0.1,
      alignItems: "center",
    },
    mainBox: {
      width: screenWidth * 0.7,
      height: 80,
      backgroundColor: "#f5f5f5",
      borderWidth: 1,
      borderColor: "#aaa",
      shadowColor: "#000",
      shadowOffset: { width: 2, height: 2 },
      shadowOpacity: 0.3,
      shadowRadius: 2,
      elevation: 4,
      justifyContent: "center",
      alignItems: "center",
      marginBottom: 40,
    },
    mainTitle: {
      fontSize: 20,
      fontWeight: "bold",
    },
    subContainer: {
      flexDirection: "row",
      justifyContent: "space-between",
      width: screenWidth * 0.9,
      paddingHorizontal: 10,
      gap: theme.spacing.md,
    },
    button: {
      flex: 1,
      backgroundColor: theme.colors.primary,
      padding: theme.spacing.sm,
      borderRadius: theme.borderRadius.md,
      alignItems: "center",
      justifyContent: "center",
      marginHorizontal: 0,
      minWidth: 0,
      elevation: 2,
    },
    buttonText: {
      ...getFontStyle("Montserrat", "600"),
      color: "#fff",
      fontSize: theme.typography.fontSize.md,
      textAlign: "center",
    },
  })
);
