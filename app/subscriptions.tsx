import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SubscriptionCard } from "../components/SubscriptionCard";
import { createThemedStyles, useTheme } from "../hooks/useTheme";
import BackButton from "./components/BackButton";

export default function SubscriptionsScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const styles = useStyles();

  const [selectedPlan, setSelectedPlan] = useState<string | null>(
    "comprehensive"
  );

  const subscriptionPlans = [
    {
      id: "search",
      title: "Car Search and Purchase",
      price: "$20 per month",
      description:
        "Access to search and purchase vehicles with detailed listings and price comparisons.",
    },
    {
      id: "sale",
      title: "Car Sale",
      price: "$20 per month",
      description:
        "Sell your car with premium listings and connect with potential buyers directly.",
    },
    {
      id: "repair",
      title: "Repair and Maintenance",
      price: "$20 per month",
      description:
        "Get access to trusted mechanics, maintenance schedules, and repair cost estimates.",
    },
    {
      id: "comprehensive",
      title: "Comprehensive",
      price: "$40 per month to receive all subscriptions",
      description:
        "All-in-one access to all features including search, sale, and repair services.",
      isPopular: true,
    },
  ];

  const handleSubscribe = () => {
    // Handle subscription logic here
    if (selectedPlan) {
      Alert.alert(
        "Subscription",
        `You have selected the ${selectedPlan} plan.`
      );
      // In a real app, you would handle the payment processing here
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.backButtonContainer}>
          <BackButton
            text="Back"
            position="top"
            onPress={() => {
              router.replace("/(tabs)/subscriptionspage");
            }}
          />
        </View>
        <Text style={styles.pageTitle}>SUBSCRIPTIONS</Text>
      </View>

      {/* Content */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        <Text style={styles.title}>Select the Plan that's Right for You</Text>

        {subscriptionPlans.map((plan) => (
          <SubscriptionCard
            key={plan.id}
            title={plan.title}
            price={plan.price}
            description={plan.description}
            isSelected={selectedPlan === plan.id}
            isPopular={plan.isPopular}
            onPress={() => setSelectedPlan(plan.id)}
            style={styles.subscriptionCard}
          />
        ))}

        {/* Additional Information */}
        <Text style={styles.additionalInfoTitle}>Additional Information</Text>
        <Text style={styles.additionalInfo}>
          This will require a month-to-month subscription and payment that can
          be cancelled at any time. If cancelled, this will take effect at the
          end of the current month. The month will be specific to each user and
          start at the time of the initial subscription.
        </Text>

        {/* Continue Button */}
        <TouchableOpacity
          style={[
            styles.continueButton,
            !selectedPlan && styles.disabledButton,
          ]}
          disabled={!selectedPlan}
          onPress={handleSubscribe}
        >
          <Text style={styles.continueButtonText}>
            {selectedPlan ? "Continue" : "Select a Plan"}
          </Text>
          {selectedPlan && (
            <Ionicons
              name="arrow-forward"
              size={20}
              color="white"
              style={styles.arrowIcon}
            />
          )}
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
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
      paddingTop: 100,
      paddingBottom: 20,
      alignItems: "center",
      position: "relative",
    },
    additionalInfoTitle: {
      fontSize: 22,
      fontWeight: "600",
      color: "#1a1a1a",
      textAlign: "left",
      marginBottom: 10,
    },
    pageTitle: {
      fontSize: 28,
      fontWeight: "bold",
      color: "#2C4EEE",
      textAlign: "center",
      marginBottom: 10,
    },
    backButtonContainer: {
      position: "absolute",
      left: 20,
      top: 50,
      zIndex: 1,
    },
    scrollView: {
      flex: 1,
    },
    scrollContent: {
      paddingHorizontal: 20,
      paddingBottom: 20,
    },
    title: {
      fontSize: 22,
      fontWeight: "600",
      color: "#1a1a1a",
      textAlign: "center",
      lineHeight: 28,
      marginBottom: 24,
    },
    subscriptionCard: {
      marginBottom: 12,
    },
    additionalInfo: {
      fontSize: 14,
      color: "#4a4a4a",
      lineHeight: 20,
      textAlign: "left",
      marginTop: 20,
      marginBottom: 20,
      paddingHorizontal: 10,
    },
    continueButton: {
      backgroundColor: "#2C4EEE",
      borderRadius: 8,
      padding: 16,
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      marginBottom: 20,
    },
    disabledButton: {
      backgroundColor: "#ccc",
    },
    continueButtonText: {
      color: "white",
      fontSize: 16,
      fontWeight: "600",
      textAlign: "center",
    },
    arrowIcon: {
      marginLeft: 8,
    },
    popularBadge: {
      position: "absolute",
      top: -10,
      left: -10,
      backgroundColor: "#2C4EEE", // bright blue to match theme
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderTopLeftRadius: 8,
      borderBottomRightRadius: 8,
      zIndex: 1,
      elevation: 3, // for Android shadow
      shadowColor: "#000", // iOS shadow
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.2,
      shadowRadius: 3,
    },
    popularText: {
      color: "white",
      fontSize: 12,
      fontWeight: "700",
      letterSpacing: 1,
    },
  })
);
