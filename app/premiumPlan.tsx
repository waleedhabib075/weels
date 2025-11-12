import { getFontStyle } from "@/utils/fontHelper";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
  Dimensions,
  Platform,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { createThemedStyles, useTheme } from "../hooks/useTheme";
import BackButton from "./components/BackButton";

const { width } = Dimensions.get("window");
const { height } = Dimensions.get("window");
const CARD_WIDTH = width * 0.9;
const CARD_HEIGHT = height * 0.55;
const CARD_PADDING = 20;

// Premium plan data
const PREMIUM_PLAN = {
  name: "PREMIUM",
  features: [
    "All available cars",
    "Seller's information + our analysis of the vehicle",
    "Concierge sale",
    "Comprehensive evaluation and repair",
    "Pickup at our location in Ypsilanti, Michigan or delivery at cost",
  ],
  price: "$50.00",
  billing: "Billed every month",
  monthly: "",
  color: "#FFFFFF",
};

export default function SubscriptionPlanScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const styles = useStyles();

  const handleStartFreeTrial = () => {
    router.push("/paymentMethods");
  };

  const renderCornerRibbon = () => {
    return (
      <View style={styles.cornerRibbon}>
        <View style={styles.ribbonTriangle} />
        <Text style={styles.ribbonText}>POPULAR</Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <BackButton
          text="Back"
          position="bottom-left"
          onPress={() => router.push("/contactInformation")}
        />

        <TouchableOpacity style={styles.headerButton}>
          <Ionicons name="notifications-outline" size={24} color="black" />
        </TouchableOpacity>
      </View>

      <View style={styles.titleContainer}>
        <Text style={styles.mainTitle}>Try Premium Plan.</Text>
      </View>

      <View style={styles.cardContainer}>
        <View style={styles.planCard}>
          <View style={styles.cardContent}>
            <View style={styles.planLabelContainer}>
              <View style={styles.planLabel}>
                <Text style={styles.planLabelText}>{PREMIUM_PLAN.name}</Text>
              </View>
            </View>

            <View style={styles.planFeatures}>
              {PREMIUM_PLAN.features.map((feature, index) => (
                <View key={index} style={styles.featureItem}>
                  <Ionicons name="checkmark" size={18} color="#000" />
                  <Text style={styles.featureText}>{feature}</Text>
                </View>
              ))}
            </View>

            <View style={styles.pricingContainer}>
              <Text style={styles.priceText}>{PREMIUM_PLAN.price}</Text>
              <Text style={styles.billingText}>{PREMIUM_PLAN.billing}</Text>
              <Text style={styles.monthlyText}>{PREMIUM_PLAN.monthly}</Text>
            </View>
          </View>

          {renderCornerRibbon()}
        </View>
      </View>

      <View style={styles.trialInfoContainer}>
        <Text style={styles.trialInfoText}>
          Cancel at any time before the end of the same day of the month for the
          date of subscription to prevent any further charges.
        </Text>
      </View>

      <View style={styles.spacer} />

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={handleStartFreeTrial}
        >
          <Text style={styles.actionButtonText}>Buy Premium</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const useStyles = createThemedStyles((theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    header: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginTop: Platform.OS === "android" ? 30 : 0,
      paddingTop: theme.spacing.md,
      paddingBottom: theme.spacing.md,
      paddingHorizontal: theme.spacing?.lg || 20,
      backgroundColor: theme.colors.background,
      zIndex: 10,
    },
    headerButton: {
      padding: theme.spacing?.xs || 10,
    },
    titleContainer: {},
    mainTitle: {
      fontSize: theme.typography.fontSize.xxl,
      ...getFontStyle("Montserrat", "500"),
      color: theme.colors.text.primary,
      marginBottom: theme.spacing.xl,
      paddingHorizontal: theme.spacing.xl,
    },
    cardContainer: {
      alignItems: "center",
      justifyContent: "center",
      marginBottom: 20,
      ...theme.shadows.sm,
    },
    planCard: {
      width: CARD_WIDTH,
      height: CARD_HEIGHT,
      borderRadius: theme.borderRadius.md,
      backgroundColor: theme.colors.secondaryBackground,
      overflow: "hidden",
    },
    cardContent: {
      flex: 1,
      padding: CARD_PADDING,
    },
    planLabelContainer: {
      flexDirection: "row",
      marginBottom: 15,
    },
    planLabel: {
      backgroundColor: "#000",
      paddingHorizontal: 12,
      paddingVertical: 4,
      borderRadius: 4,
    },
    planLabelText: {
      color: theme.colors.text.inverse,
      ...getFontStyle("Montserrat", "600"),
      fontSize: theme.typography.fontSize.xs,
    },
    planFeatures: {
      marginBottom: 10,
    },
    featureItem: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: 8,
    },
    featureText: {
      ...getFontStyle("Montserrat", "400"),
      fontSize: theme.typography.fontSize.md,
      color: theme.colors.text.secondary,
      marginBottom: 8,
      marginLeft: 5,
    },
    pricingContainer: {
      marginTop: "auto",
    },
    priceText: {
      ...getFontStyle("Montserrat", "600"),
      fontSize: theme.typography.fontSize.xxxl,
    },
    billingText: {
      ...getFontStyle("Montserrat", "400"),
      fontSize: theme.typography.fontSize.sm,
      color: theme.colors.text.light,
      marginTop: 4,
    },
    monthlyText: {
      ...getFontStyle("Montserrat", "400"),
      fontSize: theme.typography.fontSize.sm,
      color: theme.colors.text.light,
    },
    cornerRibbon: {
      position: "absolute",
      top: 0,
      right: 0,
      backgroundColor: "#F3C73D",
      width: 80,
      height: 80,
      alignItems: "center",
      justifyContent: "center",
      transform: [{ rotate: "45deg" }, { translateX: 20 }, { translateY: -20 }],
      zIndex: 3,
    },
    ribbonText: {
      fontSize: theme.typography.fontSize.xxs,
      ...getFontStyle("Montserrat", "600"),
      transform: [{ rotate: "45deg" }],
    },
    ribbonTriangle: {
      position: "absolute",
      top: 0,
      right: 0,
      width: 0,
      height: 0,
      backgroundColor: "transparent",
      borderStyle: "solid",
      borderRightWidth: 50,
      borderTopWidth: 50,
      borderRightColor: "transparent",
      borderTopColor: "#F3C73D",
      transform: [{ rotate: "-45deg" }],
    },
    trialInfoContainer: {
      paddingHorizontal: 30,
      marginBottom: 20,
    },
    trialInfoText: {
      ...getFontStyle("Montserrat", "400"),
      fontSize: theme.typography.fontSize.sm,
      color: theme.colors.text.light,
      textAlign: "center",
    },
    spacer: {
      flex: 1,
    },
    buttonContainer: {
      paddingHorizontal: theme.spacing.lg,
      paddingTop: theme.spacing.md,
      backgroundColor: theme.colors.background,
      marginBottom: Platform.OS === "android" ? 10 : 0,
    },
    actionButton: {
      backgroundColor: theme.colors.primary,
      borderRadius: theme.borderRadius.md,
      paddingHorizontal: theme.components.button.paddingHorizontal,
      height: theme.components.button.height,
      alignItems: "center",
      justifyContent: "center",
      width: "100%",
    },
    actionButtonText: {
      color: theme.colors.text.inverse,
      fontSize: theme.typography.fontSize.md,
      ...getFontStyle("Montserrat", "700"),
      textTransform: "uppercase",
    },
  })
);
