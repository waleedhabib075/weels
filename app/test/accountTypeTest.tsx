import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  Platform,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { createThemedStyles, useTheme } from "../../hooks/useTheme";

const { width } = Dimensions.get("window");
const CARD_WIDTH = width * 0.9;
const CARD_HEIGHT = 400;
const CARD_PADDING = 20;

type PlanType = "basic" | "premium";
// Hard-coded plan data
const PLANS = {
  basic: {
    name: "Free",
    features: ["Limited search", "Information and analysis of each car"],
    price: "$0.00",
    billing: "",
    monthly: "",
    color: "#FFFFFF",
  },
  premium: {
    name: "PREMIUM",
    features: [
      "All available cars",
      "Seller's information + our analysis of the vehicle",
      "Concierge sale and service",
      "Comprehensive evaluation and repair.",
      "Pickup at our location in Ypsilanti, Michigan or delivery at cost",
    ],
    price: "$50.00",
    billing: "Billed every month",
    monthly: "",
    color: "#FFFFFF",
  },
};

export default function SubscriptionPlanScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const styles = useStyles();

  // Modified animation values - using integers instead of floats for positions
  // and using useNativeDriver: true where possible
  const basicCardPosition = useRef(
    new Animated.ValueXY({ x: -40, y: 0 })
  ).current;
  const premiumCardPosition = useRef(
    new Animated.ValueXY({ x: 40, y: 0 })
  ).current;
  const basicCardScale = useRef(new Animated.Value(0.9)).current;
  const premiumCardScale = useRef(new Animated.Value(1)).current;
  const basicCardOpacity = useRef(new Animated.Value(0.8)).current;
  const premiumCardOpacity = useRef(new Animated.Value(1)).current;

  // Use separate state values for z-index instead of animated values
  const [basicCardZIndex, setBasicCardZIndex] = useState(1);
  const [premiumCardZIndex, setPremiumCardZIndex] = useState(2);

  // Track which plan is selected
  const [selectedPlan, setSelectedPlan] = useState("premium");

  // Handle start free trial
  const handleStartFreeTrial = () => {
    //router.push('/success-screen');
  };

  // Add yellow corner ribbon to premium card
  const renderCornerRibbon = () => {
    if (selectedPlan === "premium") {
      return (
        <View style={styles.cornerRibbon}>
          <View style={styles.ribbonTriangle} />
          <Text style={styles.ribbonText}>POPULAR</Text>
        </View>
      );
    }
    return null;
  };

  // Function to animate the card transition
  const animateCardTransition = (plan: React.SetStateAction<string>) => {
    if (plan === selectedPlan) return;

    setSelectedPlan(plan);

    if (plan === "basic") {
      // Update z-index with state
      setTimeout(() => {
        setBasicCardZIndex(2);
        setPremiumCardZIndex(1);
      }, 150);

      // Basic plan selected - Using useNativeDriver: true for compatible properties
      Animated.parallel([
        Animated.timing(basicCardScale, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(premiumCardScale, {
          toValue: 0.9,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(basicCardOpacity, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(premiumCardOpacity, {
          toValue: 0.8,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      // Update z-index with state
      setTimeout(() => {
        setBasicCardZIndex(1);
        setPremiumCardZIndex(2);
      }, 150);

      // Premium plan selected
      Animated.parallel([
        Animated.timing(basicCardScale, {
          toValue: 0.9,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(premiumCardScale, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(basicCardOpacity, {
          toValue: 0.8,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(premiumCardOpacity, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    }
  };

  const renderPlanCard = (planType: PlanType) => {
    const plan = PLANS[planType];
    const isBasic = planType === "basic";
    const position = isBasic ? basicCardPosition : premiumCardPosition;
    const scale = isBasic ? basicCardScale : premiumCardScale;
    const opacity = isBasic ? basicCardOpacity : premiumCardOpacity;
    const zIndex = isBasic ? basicCardZIndex : premiumCardZIndex;
    const isSelected =
      (isBasic && selectedPlan === "basic") ||
      (!isBasic && selectedPlan === "premium");

    return (
      <Animated.View
        style={[
          styles.planCard,
          {
            backgroundColor: plan.color,
            transform: [
              { translateX: position.x },
              { translateY: position.y },
              { scale: scale },
            ],
            opacity: opacity,
            zIndex: zIndex,
            shadowColor: isSelected ? "#2C4EEE" : "#000",
            shadowOffset: {
              width: 0,
              height: 3,
            },
            shadowOpacity: isSelected ? 0.4 : 0.27,
            shadowRadius: 4.65,
            elevation: isSelected ? 8 : 6,
          },
        ]}
      >
        <TouchableOpacity
          style={styles.cardTouchable}
          onPress={() => animateCardTransition(planType)}
          activeOpacity={0.9}
        >
          <View style={styles.planLabelContainer}>
            <View style={styles.planLabel}>
              <Text style={styles.planLabelText}>{plan.name}</Text>
            </View>
          </View>

          <View style={styles.planFeatures}>
            {plan.features.map(
              (
                feature:
                  | string
                  | number
                  | boolean
                  | React.ReactElement<
                      any,
                      string | React.JSXElementConstructor<any>
                    >
                  | Iterable<React.ReactNode>
                  | React.ReactPortal
                  | null
                  | undefined,
                index: React.Key | null | undefined
              ) => (
                <View key={index} style={styles.featureItem}>
                  {!isBasic && (
                    <Ionicons name="checkmark" size={18} color="#000" />
                  )}
                  <Text style={styles.featureText}>{feature}</Text>
                </View>
              )
            )}
          </View>

          <View style={styles.pricingContainer}>
            <Text style={styles.priceText}>{plan.price}</Text>
            <Text style={styles.billingText}>{plan.billing}</Text>
            <Text style={styles.monthlyText}>{plan.monthly}</Text>
          </View>
        </TouchableOpacity>

        {/* Render corner ribbon only for premium card when selected */}
        {!isBasic && selectedPlan === "premium" && renderCornerRibbon()}
      </Animated.View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* New Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.headerButton}
        >
          <Ionicons name="arrow-back" size={24} color="black" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.headerButton}>
          <Ionicons name="notifications-outline" size={24} color="black" />
        </TouchableOpacity>
      </View>

      {/* Title Content */}
      <View style={styles.titleContainer}>
        <Text style={styles.mainTitle}>Try our Premium Plan.</Text>

        {/* <Text style={styles.planInfo}>
          Choose a plan to start after your 1 week free trial
        </Text> */}
      </View>

      {/* Plan Cards Container */}
      <View style={styles.cardsContainer}>
        {renderPlanCard("basic")}
        {renderPlanCard("premium")}
      </View>

      {/* Trial Info Text */}
      <View style={styles.trialInfoContainer}>
        <Text style={styles.trialInfoText}>
          Cancel at any time before the end of the same day of the month for the
          date of subscription to prevent any further charges.
        </Text>
      </View>

      {/* Spacer to push button to bottom */}
      <View style={styles.spacer} />

      {/* Action Button */}
      <TouchableOpacity
        style={styles.actionButton}
        onPress={handleStartFreeTrial}
      >
        <Text style={styles.actionButtonText}>START FREE TRIAL</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const useStyles = createThemedStyles((theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: "#F8F8F8",
    },
    // New header styles
    header: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingTop: theme.spacing?.md || 15,
      paddingBottom: theme.spacing?.md || 15,
      paddingHorizontal: theme.spacing?.lg || 20,
      backgroundColor: "#F8F8F8",
      zIndex: 10,
    },
    headerButton: {
      padding: theme.spacing?.xs || 10,
    },
    titleContainer: {
      paddingHorizontal: 20,
      marginTop: 15,
      marginBottom: 25,
    },
    mainTitle: {
      fontFamily: theme.typography.fontFamily.primary,
      fontSize: 24,
      fontWeight: theme.typography.fontWeight.bold,
      color: "#000",
      marginBottom: 5,
    },
    subTitle: {
      fontFamily: theme.typography.fontFamily.primary,
      fontSize: 18,
      color: "#000",
      marginBottom: 20,
    },
    planInfo: {
      fontFamily: theme.typography.fontFamily.primary,
      fontSize: 16,
      color: "#000",
    },
    cardsContainer: {
      position: "relative",
      alignItems: "center",
      justifyContent: "center",
      height: CARD_HEIGHT,
      marginBottom: 10,
    },
    planCard: {
      position: "absolute",
      width: CARD_WIDTH,
      height: CARD_HEIGHT,
      borderRadius: 15,
      backgroundColor: "#FFF",
      overflow: "hidden",
    },
    cardTouchable: {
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
      color: "#FFF",
      fontFamily: theme.typography.fontFamily.primary,
      fontWeight: theme.typography.fontWeight.semiBold,
      fontSize: 12,
    },
    planFeatures: {
      marginBottom: 20,
    },
    featureItem: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: 8,
    },
    featureText: {
      fontFamily: theme.typography.fontFamily.primary,
      fontSize: 15,
      color: "#333",
      marginBottom: 8,
      marginLeft: 5,
    },
    pricingContainer: {
      marginTop: "auto",
    },
    priceText: {
      fontFamily: theme.typography.fontFamily.primary,
      fontSize: 30,
      fontWeight: theme.typography.fontWeight.bold,
      color: "#000",
    },
    billingText: {
      fontFamily: theme.typography.fontFamily.primary,
      fontSize: 14,
      color: "#666",
      marginTop: 4,
    },
    monthlyText: {
      fontFamily: theme.typography.fontFamily.primary,
      fontSize: 14,
      color: "#666",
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
      color: "#000",
      fontSize: 10,
      fontWeight: "bold",
      fontFamily: "System",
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
      fontFamily: theme.typography.fontFamily.primary,
      fontSize: 13,
      color: "#666",
      textAlign: "center",
    },
    // Added spacer to push button to bottom
    spacer: {
      flex: 1,
    },
    actionButton: {
      backgroundColor: "#2C4EEE", // Updated button color
      borderRadius: 30,
      paddingVertical: 16,
      marginHorizontal: 20,
      alignItems: "center",
      marginBottom: 15,
    },
    actionButtonText: {
      fontFamily: theme.typography.fontFamily.primary,
      fontSize: 16,
      fontWeight: theme.typography.fontWeight.bold,
      color: "#FFF",
    },
    footer: {
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      marginBottom: Platform.OS === "ios" ? 30 : 20,
    },
    footerLink: {
      fontFamily: theme.typography.fontFamily.primary,
      fontSize: 12,
      color: "#666",
    },
    footerDivider: {
      marginHorizontal: 8,
      color: "#666",
      fontSize: 12,
    },
  })
);
