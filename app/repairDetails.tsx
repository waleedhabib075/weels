import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { createThemedStyles, useTheme } from "../hooks/useTheme";
import BackButton from "./components/BackButton";

const RepairDetailsScreen = () => {
  const { theme } = useTheme();
  const styles = useStyles();
  const router = useRouter();
  const { carName, carModel } = useLocalSearchParams<{
    carName: string;
    carModel: string;
  }>();

  const repairItems = [
    {
      id: "1",
      title: "Oil Change",
      due: "Due in 1,500 miles",
      status: "pending",
    },
    {
      id: "2",
      title: "Tire Rotation",
      due: "Due in 2,000 miles",
      status: "pending",
    },
    {
      id: "3",
      title: "Brake Inspection",
      due: "Due in 3,000 miles",
      status: "upcoming",
    },
    {
      id: "4",
      title: "Air Filter Replacement",
      due: "Due in 5,000 miles",
      status: "upcoming",
    },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <BackButton
          text="Back"
          position="bottom-left"
          onPress={() => router.push("/repair")}
        />
        <Text style={styles.title}>Repair & Maintenance</Text>
        <View style={styles.headerRight} />
      </View>

      <View style={styles.carInfo}>
        <Text style={styles.carName}>
          {carName} {carModel}
        </Text>
        <Text style={styles.carSubtitle}>Maintenance Schedule</Text>
      </View>

      <ScrollView style={styles.container}>
        {repairItems.map((item) => (
          <View key={item.id} style={styles.repairItem}>
            <View style={styles.repairIcon}>
              <Ionicons
                name="build-outline"
                size={24}
                color={theme.colors.primary}
              />
            </View>
            <View style={styles.repairInfo}>
              <Text style={styles.repairTitle}>{item.title}</Text>
              <Text style={styles.repairDue}>{item.due}</Text>
            </View>
            <Ionicons
              name="chevron-forward"
              size={20}
              color={theme.colors.text.secondary}
            />
          </View>
        ))}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Maintenance History</Text>
          <View style={styles.historyItem}>
            <View style={styles.historyIcon}>
              <Ionicons
                name="checkmark-circle"
                size={20}
                color={theme.colors.success}
              />
            </View>
            <View>
              <Text style={styles.historyTitle}>Oil Change</Text>
              <Text style={styles.historyDate}>Completed on June 15, 2023</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const useStyles = createThemedStyles((theme) =>
  StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    container: {
      flex: 1,
      padding: 16,
    },
    header: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      padding: 16,
      borderBottomWidth: 1,
      borderBottomColor: theme.colors.border,
    },
    backButton: {
      padding: 4,
    },
    title: {
      fontSize: 18,
      fontWeight: "600",
      color: theme.colors.text.primary,
    },
    headerRight: {
      width: 32,
    },
    carInfo: {
      padding: 16,
      backgroundColor: theme.colors.card,
      margin: 16,
      borderRadius: 12,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 2,
    },
    carName: {
      fontSize: 20,
      fontWeight: "bold",
      color: theme.colors.text.primary,
      marginBottom: 4,
    },
    carSubtitle: {
      fontSize: 14,
      color: theme.colors.text.secondary,
    },
    repairItem: {
      flexDirection: "row",
      alignItems: "center",
      padding: 16,
      backgroundColor: theme.colors.card,
      borderRadius: 12,
      marginBottom: 12,
    },
    repairIcon: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: `${theme.colors.primary}20`,
      justifyContent: "center",
      alignItems: "center",
      marginRight: 16,
    },
    repairInfo: {
      flex: 1,
    },
    repairTitle: {
      fontSize: 16,
      fontWeight: "500",
      color: theme.colors.text.primary,
      marginBottom: 4,
    },
    repairDue: {
      fontSize: 14,
      color: theme.colors.text.secondary,
    },
    section: {
      marginTop: 24,
    },
    sectionTitle: {
      fontSize: 16,
      fontWeight: "600",
      color: theme.colors.text.primary,
      marginBottom: 16,
    },
    historyItem: {
      flexDirection: "row",
      alignItems: "center",
      padding: 12,
      backgroundColor: theme.colors.card,
      borderRadius: 12,
      marginBottom: 8,
    },
    historyIcon: {
      marginRight: 12,
    },
    historyTitle: {
      fontSize: 14,
      color: theme.colors.text.primary,
      marginBottom: 2,
    },
    historyDate: {
      fontSize: 12,
      color: theme.colors.text.secondary,
    },
  })
);

export default RepairDetailsScreen;
