import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
  Dimensions,
  Image,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { createThemedStyles, useTheme } from "../hooks/useTheme";
import BackButton from "./components/BackButton";

const { width } = Dimensions.get("window");

const NewCarDetailsScreen = () => {
  const { theme } = useTheme();
  const styles = useStyles();
  const router = useRouter();

  const car = {
    name: "Porsche",
    model: "911 Carrera S",
    year: 2023,
    price: "$120,000",
    mileage: "12,345 mi",
    location: "Los Angeles, CA",
    features: [
      "3.0L Twin-Turbo Flat-6",
      "443 HP / 390 lb-ft",
      "8-Speed PDK Automatic",
      "AWD",
      "Premium Package",
      "Sport Chrono Package",
    ],
    description:
      "Immaculate condition with full service history. No accidents, single owner. Includes all original documentation and two sets of keys.",
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Header with back button and title */}
      <View style={styles.header}>
        <BackButton
          text="Back"
          position="bottom-left"
          onPress={() => router.push("/newcars")}
        />
        <Text style={styles.headerTitle}>Vehicle Details</Text>
        <View style={styles.headerRight} />
      </View>

      {/* Car Image */}
      <View style={styles.imageContainer}>
        <Image
          source={require("../assets/images/porcshe.png")}
          style={styles.carImage}
          resizeMode="contain"
        />
      </View>

      <ScrollView style={styles.scrollView}>
        {/* Basic Info */}
        <View style={styles.section}>
          <View style={styles.titleRow}>
            <Text style={styles.carName}>
              {car.name} {car.model}
            </Text>
            <Text style={styles.price}>{car.price}</Text>
          </View>
          <Text style={styles.subtitle}>
            {car.year} • {car.mileage} • {car.location}
          </Text>
        </View>

        {/* Features */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Features</Text>
          <View style={styles.featuresContainer}>
            {car.features.map((feature, index) => (
              <View key={index} style={styles.featureItem}>
                <Ionicons
                  name="checkmark-circle"
                  size={18}
                  color={theme.colors.primary}
                />
                <Text style={styles.featureText}>{feature}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Description */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.description}>{car.description}</Text>
        </View>

        {/* Action Buttons */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.secondaryButton}>
            <Ionicons
              name="heart-outline"
              size={20}
              color={theme.colors.primary}
            />
            <Text style={[styles.buttonText, { color: theme.colors.primary }]}>
              Save
            </Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.primaryButton}>
            <Text
              style={[styles.buttonText, { color: theme.colors.text.inverse }]}
            >
              Contact Seller
            </Text>
            <Ionicons
              name="arrow-forward"
              size={20}
              color={theme.colors.text.inverse}
            />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

const useStyles = createThemedStyles((theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    header: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      padding: 16,
      backgroundColor: theme.colors.primary,
      paddingTop: Platform.OS === "ios" ? 50 : 20,
    },
    backButton: {
      padding: 8,
    },
    headerTitle: {
      color: theme.colors.text.inverse,
      fontSize: 18,
      fontWeight: "600",
    },
    headerRight: {
      width: 40,
    },
    imageContainer: {
      height: 200,
      backgroundColor: "#f5f5f5",
      justifyContent: "center",
      alignItems: "center",
    },
    carImage: {
      width: width * 0.9,
      height: "100%",
    },
    scrollView: {
      flex: 1,
      padding: 16,
    },
    section: {
      marginBottom: 24,
    },
    titleRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 8,
    },
    carName: {
      fontSize: 24,
      fontWeight: "700",
      color: theme.colors.text.primary,
    },
    price: {
      fontSize: 22,
      fontWeight: "700",
      color: theme.colors.primary,
    },
    subtitle: {
      fontSize: 14,
      color: theme.colors.text.secondary,
      marginBottom: 8,
    },
    sectionTitle: {
      fontSize: 18,
      fontWeight: "600",
      color: theme.colors.text.primary,
      marginBottom: 12,
    },
    featuresContainer: {
      flexDirection: "row",
      flexWrap: "wrap",
      marginHorizontal: -8,
    },
    featureItem: {
      flexDirection: "row",
      alignItems: "center",
      width: "50%",
      padding: 8,
    },
    featureText: {
      marginLeft: 8,
      color: theme.colors.text.primary,
    },
    description: {
      fontSize: 14,
      lineHeight: 22,
      color: theme.colors.text.secondary,
    },
    buttonContainer: {
      flexDirection: "row",
      marginTop: 16,
      marginBottom: 24,
    },
    primaryButton: {
      flex: 2,
      flexDirection: "row",
      backgroundColor: theme.colors.primary,
      padding: 16,
      borderRadius: 8,
      justifyContent: "center",
      alignItems: "center",
      marginLeft: 8,
    },
    secondaryButton: {
      flex: 1,
      flexDirection: "row",
      borderWidth: 1,
      borderColor: theme.colors.primary,
      padding: 16,
      borderRadius: 8,
      justifyContent: "center",
      alignItems: "center",
      marginRight: 8,
    },
    buttonText: {
      fontSize: 16,
      fontWeight: "700",
      marginHorizontal: 8,
      textTransform: "uppercase",
    },
  })
);

export default NewCarDetailsScreen;
