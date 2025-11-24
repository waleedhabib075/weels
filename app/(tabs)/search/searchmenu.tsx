import { useRouter } from "expo-router";
import React from "react";
import { Platform, StyleSheet, Text, View } from "react-native";
import BackButton from "../../components/BackButton";
import CustomButton from "../../components/custombutton";

const theme = {
  spacing: {
    sm: 8,
    md: 16,
    lg: 24,
    screenPadding: 20,
  },
  borderRadius: {
    sm: 4,
    md: 8,
    lg: 12,
  },
  colors: {
    primary: "#0f9336",
    secondary: "#6c757d",
  },
};

export default function SearchMenu() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.pageTitle}>FILTER</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>Car Search - New or Existing</Text>
        <Text style={styles.description}>
          Create a new search or review/edit previous search
        </Text>
        <View style={styles.buttonContainer}>
          <CustomButton
            title="New"
            onPress={() => {
              router.push("/(tabs)/search/filter?tab=new");
            }}
            icon="add-circle"
            style={{ flex: 1 }}
          />
          <CustomButton
            title="Existing"
            onPress={() => {
              router.push("/(tabs)/search/existing");
            }}
            icon="search"
            style={{ flex: 1 }}
          />
        </View>
      </View>
      <BackButton
        text="Back"
        position="bottom-left"
        onPress={() => router.back()}
      />
    </View>
  );
}

const styles = StyleSheet.create({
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
    textAlign: "left",
    lineHeight: 28,
  },

  description: {
    fontSize: 16,
    color: "#4a4a4a",
    textAlign: "left",
    lineHeight: 24,
    paddingHorizontal: 20,
  },

  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    maxWidth: 420,
    gap: 16,
  },
});
