import BackButton from "@/app/components/BackButton";
import CustomButton from "@/app/components/custombutton";
import { createThemedStyles } from "@/hooks/useTheme";
import { getFontStyle } from "@/utils/fontHelper";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Dimensions, ScrollView, StyleSheet, Text, View } from "react-native";

const { width } = Dimensions.get("window");

export default function ExistingSearch() {
  const router = useRouter();
  const styles = useStyles();

  // Mock search data - replace with actual search history from storage/API
  const [searchHistory] = useState([
    { id: 1, name: "Family SUV", count: 12 },
    { id: 2, name: "Sports Car", count: 8 },
    { id: 3, name: "Electric Vehicle", count: 15 },
    { id: 4, name: "Budget Car", count: 25 },
    { id: 5, name: "Luxury Sedan", count: 6 },
    { id: 6, name: "Truck", count: 10 },
  ]);

  const handleSearchPress = (searchId: number, searchName: string) => {
    // Navigate to search results page with specific search filters
    router.push({
      pathname: "/(tabs)/search/search",
      params: { searchId: searchId.toString(), searchName: searchName },
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <BackButton
          text="Back"
          position="bottom-left"
          onPress={() => router.push("/(tabs)/search/searchmenu")}
        />
        <Text style={styles.headerText}>EXISTING SEARCHES</Text>
      </View>

      <ScrollView style={styles.scrollView}>
        <View style={styles.mainContainer}>
          {/* Main instruction text */}
          <View style={styles.instructionContainer}>
            <Text style={styles.instructionTitle}>Your Saved Searches</Text>
            <Text style={styles.instructionSubtext}>
              Click on a button to see the cars available from a saved search
            </Text>
          </View>

          {/* Search buttons */}
          <View style={styles.searchButtonsContainer}>
            {Array.from(
              { length: Math.ceil(searchHistory.length / 2) },
              (_, rowIndex) => (
                <View key={rowIndex} style={styles.buttonRow}>
                  <CustomButton
                    title={searchHistory[rowIndex * 2].name}
                    onPress={() =>
                      handleSearchPress(
                        searchHistory[rowIndex * 2].id,
                        searchHistory[rowIndex * 2].name
                      )
                    }
                    style={styles.searchButton}
                  />
                  {searchHistory[rowIndex * 2 + 1] && (
                    <CustomButton
                      title={searchHistory[rowIndex * 2 + 1].name}
                      onPress={() =>
                        handleSearchPress(
                          searchHistory[rowIndex * 2 + 1].id,
                          searchHistory[rowIndex * 2 + 1].name
                        )
                      }
                      style={styles.searchButton}
                    />
                  )}
                </View>
              )
            )}
          </View>
        </View>
      </ScrollView>
      <BackButton
        text="Back"
        position="bottom-left"
        onPress={() => router.push("/(tabs)/carsearch")}
      />
    </View>
  );
}

const useStyles = createThemedStyles((theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    topBar: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: theme.colors.background,
      paddingHorizontal: theme.spacing.lg,
      paddingTop: theme.spacing.xxl * 2,
      paddingBottom: theme.spacing.lg,
      position: "relative",
    },
    headerText: {
      ...getFontStyle("Montserrat", "600"),
      fontSize: 28,
      color: "#0f9336",
      fontWeight: "bold",
      textAlign: "center",
    },
    scrollView: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    mainContainer: {
      flex: 1,
      alignItems: "center",
      backgroundColor: theme.colors.background,
      paddingVertical: theme.spacing.xl,
    },
    instructionContainer: {
      width: width - 40,
      alignItems: "center",
      marginBottom: theme.spacing.xxl * 1.5,
    },
    instructionTitle: {
      fontSize: 18,
      fontWeight: "600",
      color: "#0f9336",
      textAlign: "center",
      lineHeight: 26,
      marginBottom: theme.spacing.xxl * 1.5,
    },
    instructionSubtext: {
      fontSize: 16,
      color: "#4a4a4a",
      textAlign: "left",
      lineHeight: 22,
      paddingHorizontal: 20,
    },
    searchButtonsContainer: {
      width: width - 40,
      marginTop: theme.spacing.xxl * 0.5,
    },
    buttonRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: theme.spacing.lg,
    },
    searchButton: {
      flex: 1,
      marginHorizontal: theme.spacing.xs,
    },
  })
);
