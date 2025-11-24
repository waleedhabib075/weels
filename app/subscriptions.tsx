import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SubscriptionCard } from "../components/SubscriptionCard";
import { createThemedStyles, useTheme } from "../hooks/useTheme";
import BackButton from "./components/BackButton";
import CustomButton from "./components/custombutton";

export default function SubscriptionsScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const styles = useStyles();
  const { paymentSuccess, selectedPlan: paramPlan, amount } = useLocalSearchParams<{
    paymentSuccess?: string;
    selectedPlan?: string;
    amount?: string;
  }>();

  const [selectedPlan, setSelectedPlan] = useState<string | null>(
    paramPlan || "comprehensive"
  );
  const [showBackButton, setShowBackButton] = useState(false);
  const [currentSubscription, setCurrentSubscription] = useState<{
    plan: string;
    amount: string;
  } | null>(null);

  useEffect(() => {
    if (paymentSuccess === "true" && amount && paramPlan) {
      setCurrentSubscription({ plan: paramPlan, amount });
      Alert.alert(
        "Subscription Successful!",
        `You have successfully subscribed for $${amount} per month. Your subscription is now active.`,
        [{ text: "OK" }]
      );
    }
  }, [paymentSuccess, amount, paramPlan]);

  const handleScroll = (event: any) => {
    const { contentOffset, contentSize, layoutMeasurement } = event.nativeEvent;
    const isAtBottom =
      contentOffset.y + layoutMeasurement.height >= contentSize.height - 50;
    setShowBackButton(isAtBottom);
  };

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
      // Navigate to payment methods with selected plan
      router.push({
        pathname: "/(tabs)/paymentMethods",
        params: { selectedPlan: selectedPlan }
      });
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.pageTitle}>SUBSCRIPTIONS</Text>
        <Text style={styles.title}>Select the Plan that's Right for You</Text>
      </View>

      {/* Current Subscription Status */}
      {currentSubscription && (
        <View style={styles.currentSubscriptionContainer}>
          <Text style={styles.currentSubscriptionTitle}>Current Subscription</Text>
          <View style={styles.currentSubscriptionDetails}>
            <Text style={styles.currentSubscriptionPlan}>
              {subscriptionPlans.find(p => p.id === currentSubscription.plan)?.title || currentSubscription.plan}
            </Text>
            <Text style={styles.currentSubscriptionAmount}>
              ${currentSubscription.amount} per month
            </Text>
          </View>
        </View>
      )}

      {/* Content */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
      >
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

        {/* Continue Button - centered like profile.tsx */}
        <View style={styles.buttonContainer}>
          <CustomButton
            title={selectedPlan ? "Continue" : "Select a Plan"}
            icon={selectedPlan ? "arrow-forward" : undefined}
            onPress={selectedPlan ? handleSubscribe : () => {}}
            style={{
              ...styles.continueButton,
              ...(!selectedPlan && styles.disabledButton),
            }}
          />
        </View>
      </ScrollView>

      {/* Back Button - conditional like profile.tsx */}
      {showBackButton && (
        <BackButton
          text="Back"
          position="bottom-left"
          onPress={() => {
            router.replace("/(tabs)/subscriptionspage");
          }}
        />
      )}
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
      color: "#0f9336",
      textAlign: "center",
      marginBottom: 10,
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
      textAlign: "left",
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
    buttonContainer: {
      width: "100%",
      maxWidth: 250,
      marginTop: 20,
      alignSelf: "center",
      alignItems: "center",
      justifyContent: "center",
    },
    continueButton: {
      width: "100%",
    },
    disabledButton: {
      backgroundColor: "#ccc",
    },
    arrowIcon: {
      marginLeft: 8,
    },
    popularBadge: {
      position: "absolute",
      top: -10,
      left: -10,
      backgroundColor: "#0f9336", // primary green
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
    currentSubscriptionContainer: {
      backgroundColor: "#e8f5e8",
      marginHorizontal: 20,
      marginTop: 10,
      padding: 15,
      borderRadius: theme.borderRadius.md,
      borderWidth: 1,
      borderColor: "#0f9336",
    },
    currentSubscriptionTitle: {
      fontSize: 18,
      fontWeight: "600",
      color: "#0f9336",
      marginBottom: 8,
    },
    currentSubscriptionDetails: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    currentSubscriptionPlan: {
      fontSize: 16,
      fontWeight: "500",
      color: "#1a1a1a",
      flex: 1,
    },
    currentSubscriptionAmount: {
      fontSize: 18,
      fontWeight: "700",
      color: "#0f9336",
    },
  })
);
