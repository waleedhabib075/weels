import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  SafeAreaView,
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
      price: "$20/month",
      description:
        "Access to search and purchase vehicles with detailed listings and price comparisons.",
    },
    {
      id: "sale",
      title: "Car Sale",
      price: "$20/month",
      description:
        "Sell your car with premium listings and connect with potential buyers directly.",
    },
    {
      id: "repair",
      title: "Repair and Maintenance",
      price: "$20/month",
      description:
        "Get access to trusted mechanics, maintenance schedules, and repair cost estimates.",
    },
    {
      id: "comprehensive",
      title: "Comprehensive",
      price: "$40/month",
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
      <View style={styles.header}>
        <BackButton
          text="Back"
          position="top-right"
          onPress={() => {
            console.log("Subscriptions: Navigating to subscriptionspage");
            router.replace("/(tabs)/subscriptionspage");
          }}
        />
        <Text style={styles.headerTitle}>Choose Your Plan</Text>
        <View style={styles.headerRight} />
      </View>

      <View style={styles.scrollContent}>
        <Text style={styles.subtitle}>
          Select the plan that's right for you
        </Text>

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

        <View style={styles.infoBox}>
          <Ionicons
            name="information-circle"
            size={20}
            color={theme.colors.primary}
            style={styles.infoIcon}
          />
          <Text style={styles.infoText}>
            You can cancel your subscription anytime. All plans include a 14-day
            free trial.
          </Text>
        </View>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[
            styles.subscribeButton,
            !selectedPlan && styles.disabledButton,
          ]}
          disabled={!selectedPlan}
          onPress={handleSubscribe}
        >
          <Text style={styles.subscribeButtonText}>
            {selectedPlan ? "Continue with Selected Plan" : "Select a Plan"}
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
      </View>
    </SafeAreaView>
  );
}

const useStyles = createThemedStyles((theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
      paddingTop: 10,
    },
    header: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      padding: 16,
      borderBottomWidth: 1,
      borderBottomColor: theme.colors.border,
    },
    headerTitle: {
      fontSize: 18,
      fontWeight: "600",
      color: theme.colors.text.primary,
    },
    headerRight: {
      width: 24, // Same as back button for balance
    },
    backButton: {
      padding: 4,
    },
    scrollContent: {
      padding: 10,
      paddingTop: 0,
      paddingBottom: 100, // Extra space for the fixed button
    },
    subtitle: {
      fontSize: 16,
      color: theme.colors.text.secondary,
      marginBottom: 24,
      textAlign: "center",
    },
    subscriptionCard: {
      marginBottom: 10,
    },
    infoBox: {
      flexDirection: "row",
      backgroundColor: theme.colors.card,
      borderRadius: 8,
      padding: 12,
      marginTop: 8,
      alignItems: "flex-start",
    },
    infoIcon: {
      marginRight: 8,
      marginTop: 2,
    },
    infoText: {
      flex: 1,
      fontSize: 14,
      color: theme.colors.text.secondary,
      lineHeight: 20,
    },
    footer: {
      position: "absolute",
      bottom: 0,
      left: 0,
      right: 0,
      padding: 16,
      backgroundColor: theme.colors.background,
      borderTopWidth: 1,
      borderTopColor: theme.colors.border,
    },
    subscribeButton: {
      backgroundColor: theme.colors.primary,
      borderRadius: 8,
      padding: 16,
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
    },
    disabledButton: {
      backgroundColor: theme.colors.disabled,
    },
    subscribeButtonText: {
      color: "white",
      fontSize: 16,
      fontWeight: "600",
      textAlign: "center",
    },
    arrowIcon: {
      marginLeft: 8,
    },
  })
);
