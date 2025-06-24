import { getFontStyle } from "@/utils/fontHelper";
import { Ionicons } from "@expo/vector-icons";
import { Picker } from "@react-native-picker/picker";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Alert,
  Keyboard,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { createThemedStyles, useTheme } from "../hooks/useTheme";
import CustomBottomNavigation from "./components/customBottomNavigation";

type PaymentMethod = "paypal" | "stripe" | "card" | "Bank Transfer";
type PaymentScreen = "methods" | "form";

export default function PaymentScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const styles = useStyles();

  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>("card");
  const [currentScreen, setCurrentScreen] = useState<PaymentScreen>("methods");

  const [cardNumber, setCardNumber] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [cvv, setCvv] = useState("");
  const [cardholderName, setCardholderName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [isKeyboardVisible, setKeyboardVisible] = useState(false);

  // New states for Bank Transfer
  const [accountHolderName, setAccountHolderName] = useState("");
  const [bankName, setBankName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [routingNumber, setRoutingNumber] = useState("");
  const [accountType, setAccountType] = useState("checking"); // Default to checking

  // Handle keyboard visibility
  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      "keyboardDidShow",
      () => {
        setKeyboardVisible(true);
      }
    );
    const keyboardDidHideListener = Keyboard.addListener(
      "keyboardDidHide",
      () => {
        setKeyboardVisible(false);
      }
    );

    return () => {
      keyboardDidHideListener.remove();
      keyboardDidShowListener.remove();
    };
  }, []);

  const handleSelectPaymentMethod = (method: PaymentMethod) => {
    setSelectedMethod(method);
    setCurrentScreen("form");
  };

  const handleBackToMethods = () => {
    setCurrentScreen("methods");
  };

  const handleConfirmPayment = () => {
    Alert.alert("Payment Sent", "You have successfully subscribed.", [
      {
        text: "OK",
        onPress: () => router.push("/home"),
      },
    ]);
  };

  const processACHTransaction = async (bankAccountDetails: {
    accountType: string;
    routingNumber: string;
    accountNumber: string;
    nameOnAccount: string;
    firstName: string;
    lastName: string;
    address: string;
    city: string;
    state: string;
    zip: string;
    country: string;
  }) => {
    const url = "https://api.authorize.net/xml/v1/request.api";
    const requestPayload = {
      createTransactionRequest: {
        merchantAuthentication: {
          name: "API_LOGIN_ID",
          transactionKey: "API_TRANSACTION_KEY",
        },
        refId: "123456",
        transactionRequest: {
          transactionType: "authCaptureTransaction",
          amount: "5",
          payment: {
            bankAccount: {
              accountType: bankAccountDetails.accountType,
              routingNumber: bankAccountDetails.routingNumber,
              accountNumber: bankAccountDetails.accountNumber,
              nameOnAccount: bankAccountDetails.nameOnAccount,
            },
          },
          billTo: {
            firstName: bankAccountDetails.firstName,
            lastName: bankAccountDetails.lastName,
            address: bankAccountDetails.address,
            city: bankAccountDetails.city,
            state: bankAccountDetails.state,
            zip: bankAccountDetails.zip,
            country: bankAccountDetails.country,
          },
        },
      },
    };

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestPayload),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error("Error processing ACH transaction:", error);
      throw error;
    }
  };

  const renderPaymentMethodsScreen = () => {
    return (
      <>
        <View style={styles.detailsCard}>
          <View style={styles.detailsContent}>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Date</Text>
              <Text style={styles.detailText}>
                {new Date().toLocaleDateString()}
              </Text>
            </View>

            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Plan</Text>
              <Text style={styles.detailText}>Premium Monthly</Text>
            </View>

            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Renewal</Text>
              <Text style={styles.detailText}>Auto-renewal</Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalAmount}>$50.00</Text>
            </View>
          </View>
        </View>

        <Text style={styles.infoTitle}>Payment Methods</Text>

        <View style={styles.paymentMethodsContainer}>
          <TouchableOpacity
            style={styles.paymentButton}
            onPress={() => handleSelectPaymentMethod("paypal")}
          >
            <Text style={styles.logoText}>PayPal</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.paymentButton}
            onPress={() => handleSelectPaymentMethod("stripe")}
          >
            <Text style={styles.logoText}>Stripe</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.paymentButton}
            onPress={() => handleSelectPaymentMethod("card")}
          >
            <Text style={styles.logoText}>Credit Card</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.paymentButton}
            onPress={() => handleSelectPaymentMethod("Bank Transfer")}
          >
            <Text style={styles.logoText}>Bank Account</Text>
          </TouchableOpacity>
        </View>
      </>
    );
  };

  const renderCreditCardForm = () => {
    return (
      <View style={styles.formWrapper}>
        <View style={styles.cardPreview}>
          <View style={styles.cardChip}></View>
          <Text style={styles.cardNumber}>
            {cardNumber || "1234 1234 1234 1234"}
          </Text>
          <View style={styles.cardDetails}>
            <Text style={styles.cardHolderName}>
              {cardholderName || "Wade Warren"}
            </Text>
            <Text style={styles.cardExpiry}>{expiryDate || "03/30"}</Text>
          </View>
          <View style={styles.cardBrand}>
            <Text style={styles.visaText}>VISA</Text>
          </View>
        </View>

        <View style={styles.formContainer}>
          <Text style={styles.formLabel}>Card Number</Text>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.textInput}
              placeholder="0000 0000 0000 0000"
              keyboardType="number-pad"
              value={cardNumber}
              onChangeText={setCardNumber}
            />
            <Ionicons
              name="card-outline"
              size={20}
              color="#999"
              style={styles.inputIcon}
            />
          </View>

          <View style={styles.rowInputs}>
            <View style={styles.halfInput}>
              <Text style={styles.formLabel}>Expiry Date</Text>
              <TextInput
                style={styles.textInput}
                placeholder="MM/YY"
                keyboardType="number-pad"
                value={expiryDate}
                onChangeText={setExpiryDate}
              />
            </View>
            <View style={styles.halfInput}>
              <Text style={styles.formLabel}>CVV</Text>
              <TextInput
                style={styles.textInput}
                placeholder="000"
                keyboardType="number-pad"
                value={cvv}
                onChangeText={setCvv}
              />
            </View>
          </View>

          <Text style={styles.formLabel}>Card Holder Name</Text>
          <TextInput
            style={styles.textInput}
            placeholder="Wade Warren"
            value={cardholderName}
            onChangeText={setCardholderName}
          />

          <View style={styles.termsContainer}>
            <Pressable
              style={styles.checkbox}
              onPress={() => setTermsAccepted(!termsAccepted)}
            >
              {termsAccepted && (
                <Ionicons name="checkmark" size={16} color="#2C4EEE" />
              )}
            </Pressable>
            <Text style={styles.termsText}>I agree terms and conditions</Text>
          </View>

          {/* Add extra space at the bottom when on Android to ensure the form is scrollable beyond the button */}
          {Platform.OS === "android" && <View style={styles.androidSpacer} />}
        </View>
      </View>
    );
  };

  const renderPayPalForm = () => {
    return (
      <View style={styles.formWrapper}>
        <View style={[styles.cardPreview, styles.paypalCard]}>
          <Text style={styles.paypalLogo}>PayPal</Text>
          <Text style={styles.paypalTagline}>The safer, easier way to pay</Text>
        </View>

        <View style={styles.formContainer}>
          <Text style={styles.formLabel}>Email</Text>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.textInput}
              placeholder="email@example.com"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />
            <Ionicons
              name="mail-outline"
              size={20}
              color="#999"
              style={styles.inputIcon}
            />
          </View>

          <Text style={styles.formLabel}>Password</Text>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.textInput}
              placeholder="••••••••"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />
            <Ionicons
              name="lock-closed-outline"
              size={20}
              color="#999"
              style={styles.inputIcon}
            />
          </View>

          <View style={styles.termsContainer}>
            <Pressable
              style={styles.checkbox}
              onPress={() => setTermsAccepted(!termsAccepted)}
            >
              {termsAccepted && (
                <Ionicons name="checkmark" size={16} color="#2C4EEE" />
              )}
            </Pressable>
            <Text style={styles.termsText}>I agree terms and conditions</Text>
          </View>

          <TouchableOpacity style={styles.forgotPasswordLink}>
            <Text style={styles.forgotPasswordText}>Forgot password?</Text>
          </TouchableOpacity>

          {/* Add extra space at the bottom when on Android to ensure the form is scrollable beyond the button */}
          {Platform.OS === "android" && <View style={styles.androidSpacer} />}
        </View>
      </View>
    );
  };

  const renderStripeForm = () => {
    return (
      <View style={styles.formWrapper}>
        <View style={[styles.cardPreview, styles.stripeCard]}>
          <Text style={styles.stripeLogo}>Stripe</Text>
          <Text style={styles.stripeTagline}>Simple & secure payment</Text>
        </View>

        <View style={styles.formContainer}>
          <Text style={styles.formLabel}>Card Number</Text>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.textInput}
              placeholder="0000 0000 0000 0000"
              keyboardType="number-pad"
              value={cardNumber}
              onChangeText={setCardNumber}
            />
            <Ionicons
              name="card-outline"
              size={20}
              color="#999"
              style={styles.inputIcon}
            />
          </View>

          <View style={styles.rowInputs}>
            <View style={styles.halfInput}>
              <Text style={styles.formLabel}>Expiry Date</Text>
              <TextInput
                style={styles.textInput}
                placeholder="MM/YY"
                keyboardType="number-pad"
                value={expiryDate}
                onChangeText={setExpiryDate}
              />
            </View>
            <View style={styles.halfInput}>
              <Text style={styles.formLabel}>CVC</Text>
              <TextInput
                style={styles.textInput}
                placeholder="000"
                keyboardType="number-pad"
                value={cvv}
                onChangeText={setCvv}
              />
            </View>
          </View>

          <Text style={styles.formLabel}>Cardholder Name</Text>
          <TextInput
            style={styles.textInput}
            placeholder="Full name"
            value={cardholderName}
            onChangeText={setCardholderName}
          />

          <View style={styles.termsContainer}>
            <Pressable
              style={styles.checkbox}
              onPress={() => setTermsAccepted(!termsAccepted)}
            >
              {termsAccepted && (
                <Ionicons name="checkmark" size={16} color="#2C4EEE" />
              )}
            </Pressable>
            <Text style={styles.termsText}>I agree terms and conditions</Text>
          </View>

          {/* Add extra space at the bottom when on Android to ensure the form is scrollable beyond the button */}
          {Platform.OS === "android" && <View style={styles.androidSpacer} />}
        </View>
      </View>
    );
  };

  const renderBankTransferForm = () => {
    return (
      <View style={styles.formWrapper}>
        <Text style={styles.infoTitle}>Bank Account</Text>

        <View style={styles.formContainer}>
          <Text style={styles.formLabel}>Name on Account</Text>
          <TextInput
            style={styles.textInput}
            placeholder="Full Name"
            value={accountHolderName}
            onChangeText={setAccountHolderName}
          />

          <Text style={styles.formLabel}>Account Type</Text>
          <View style={styles.dropdownWrapper}>
            <Picker
              selectedValue={accountType}
              onValueChange={(itemValue: string) => setAccountType(itemValue)}
              style={styles.dropdown}
            >
              <Picker.Item label="Checking" value="checking" />
              <Picker.Item label="Savings" value="savings" />
            </Picker>
          </View>

          <Text style={styles.formLabel}>Routing Number</Text>
          <TextInput
            style={styles.textInput}
            placeholder="Routing Number"
            keyboardType="number-pad"
            value={routingNumber}
            onChangeText={setRoutingNumber}
          />

          <Text style={styles.formLabel}>Account Number</Text>
          <TextInput
            style={styles.textInput}
            placeholder="Account Number"
            keyboardType="number-pad"
            value={accountNumber}
            onChangeText={setAccountNumber}
          />

          <View style={styles.termsContainer}>
            <Pressable
              style={styles.checkbox}
              onPress={() => setTermsAccepted(!termsAccepted)}
            >
              {termsAccepted && (
                <Ionicons name="checkmark" size={16} color="#2C4EEE" />
              )}
            </Pressable>
            <Text style={styles.termsText}>I agree terms and conditions</Text>
          </View>

          {/* Add extra space at the bottom when on Android to ensure the form is scrollable beyond the button */}
          {Platform.OS === "android" && <View style={styles.androidSpacer} />}
        </View>
      </View>
    );
  };

  const renderPaymentForm = () => {
    switch (selectedMethod) {
      case "paypal":
        return renderPayPalForm();
      case "stripe":
        return renderStripeForm();
      case "card":
        return renderCreditCardForm();
      case "Bank Transfer":
        return renderBankTransferForm();
      default:
        return null;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <TouchableOpacity
          onPress={
            currentScreen === "methods"
              ? () => router.back()
              : handleBackToMethods
          }
          style={styles.headerButton}
        >
          <Ionicons name="arrow-back" size={24} color="black" />
        </TouchableOpacity>

        {currentScreen === "form" && (
          <Text style={styles.headerTitle}>Payment</Text>
        )}

        <TouchableOpacity style={styles.headerButton}>
          {currentScreen === "methods" && (
            <Ionicons name="add" size={24} color="black" />
          )}
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          // Add extra padding when keyboard is visible on Android
          Platform.OS === "android" &&
            isKeyboardVisible &&
            styles.keyboardOpenContent,
        ]}
        keyboardShouldPersistTaps="handled"
      >
        {currentScreen === "methods"
          ? renderPaymentMethodsScreen()
          : renderPaymentForm()}
      </ScrollView>

      {/* Only show confirmation button when keyboard is not visible on Android or on iOS */}
      {currentScreen === "form" &&
        !(Platform.OS === "android" && isKeyboardVisible) && (
          <TouchableOpacity
            style={styles.confirmButton}
            onPress={handleConfirmPayment}
          >
            <Text style={styles.confirmButtonText}>Confirm Payment</Text>
          </TouchableOpacity>
        )}
      <CustomBottomNavigation />
    </SafeAreaView>
  );
}

const useStyles = createThemedStyles((theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    scrollContent: {
      paddingBottom: 90,
    },
    keyboardOpenContent: {
      paddingBottom: 200, // Extra padding when keyboard is open on Android
    },
    header: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginTop: Platform.OS === "android" ? 30 : 0,
      paddingTop: theme.spacing?.md || 15,
      paddingBottom: theme.spacing?.md || 15,
      paddingHorizontal: theme.spacing?.lg || 20,
      backgroundColor: theme.colors.background,
      zIndex: 10,
    },
    headerButton: {
      padding: theme.spacing?.xs || 10,
    },
    headerTitle: {
      fontSize: theme.typography.fontSize.lg,
      ...getFontStyle("Montserrat", "500"),
    },
    paymentMethodsContainer: {
      flexDirection: "column",
      justifyContent: "space-between",
      marginHorizontal: 20,
      marginBottom: 10,
      gap: 10,
    },
    paymentButton: {
      justifyContent: "center",
      backgroundColor: theme.colors.primary,
      width: "100%",
      borderRadius: theme.borderRadius.md,
      paddingVertical: Platform.OS === "android" ? 10 : 15,
      alignItems: "center",
    },
    logoText: {
      color: theme.colors.text.inverse,
      fontSize: theme.typography.fontSize.md,
      ...getFontStyle("Montserrat", "600"),
    },
    detailsCard: {
      marginHorizontal: 20,
      backgroundColor: theme.colors.card,
      borderRadius: theme.borderRadius.md,
      overflow: "hidden",
      marginBottom: 20,
      ...theme.shadows.sm,
    },
    detailsContent: {
      padding: 20,
    },
    detailRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: 15,
    },
    detailLabel: {
      ...getFontStyle("Montserrat", "400"),
      fontSize: theme.typography.fontSize.md,
      color: theme.colors.text.secondary,
    },
    detailText: {
      ...getFontStyle("Montserrat", "400"),
      fontSize: theme.typography.fontSize.md,
      color: theme.colors.text.secondary,
    },
    divider: {
      height: 1,
      backgroundColor: "#EEEEEE",
      marginVertical: 15,
    },
    totalRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    totalLabel: {
      ...getFontStyle("Montserrat", "600"),
      fontSize: theme.typography.fontSize.lg,
    },
    totalAmount: {
      ...getFontStyle("Montserrat", "600"),
      fontSize: theme.typography.fontSize.xl,
    },
    infoTitle: {
      ...getFontStyle("Montserrat", "600"),
      fontSize: theme.typography.fontSize.lg,
      marginBottom: 20,
      marginHorizontal: 20,
    },
    formWrapper: {
      paddingHorizontal: 20,
    },
    formContainer: {
      marginTop: 20,
    },
    formLabel: {
      ...getFontStyle("Montserrat", "400"),
      fontSize: theme.typography.fontSize.md,
      color: theme.colors.text.secondary,
      marginBottom: 5,
    },
    inputWrapper: {
      position: "relative",
      marginBottom: 15,
    },
    inputIcon: {
      position: "absolute",
      right: 15,
      top: 13,
    },
    textInput: {
      width: "100%",
      height: 45,
      borderRadius: theme.borderRadius.md,
      paddingHorizontal: theme.spacing.lg,
      backgroundColor: "white",
      fontSize: theme.typography.fontSize.sm,
      color: theme.colors.text.primary,
      ...getFontStyle("Montserrat", "normal"),
    },
    rowInputs: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: 15,
    },
    halfInput: {
      width: "48%",
    },
    termsContainer: {
      flexDirection: "row",
      alignItems: "center",
      marginVertical: 20,
    },
    checkbox: {
      width: 20,
      height: 20,
      borderRadius: theme.borderRadius.xs,
      borderWidth: 1,
      borderColor: theme.colors.primary,
      marginRight: 10,
      alignItems: "center",
      justifyContent: "center",
    },
    termsText: {
      ...getFontStyle("Montserrat", "400"),
      fontSize: theme.typography.fontSize.sm,
      color: theme.colors.text.secondary,
    },
    confirmButton: {
      position: "absolute",
      bottom: 20,
      left: 20,
      right: 20,
      backgroundColor: theme.colors.primary,
      borderRadius: theme.borderRadius.md,
      paddingVertical: Platform.OS === "android" ? 10 : 15,
      alignItems: "center",
      zIndex: 999,
    },
    confirmButtonText: {
      ...getFontStyle("Montserrat", "600"),
      fontSize: theme.typography.fontSize.md,
      color: theme.colors.text.inverse,
    },
    cardPreview: {
      height: 180,
      backgroundColor: "#1E3A8A",
      borderRadius: theme.borderRadius.md,
      padding: 20,
      marginTop: 10,
      justifyContent: "space-between",
    },
    cardChip: {
      width: 40,
      height: 30,
      backgroundColor: "#F8D64E",
      borderRadius: theme.borderRadius.md,
      marginBottom: 20,
    },
    cardNumber: {
      color: theme.colors.text.inverse,
      ...getFontStyle("Montserrat", "500"),
      fontSize: theme.typography.fontSize.lg,
      letterSpacing: 2,
      marginBottom: 20,
    },
    cardDetails: {
      flexDirection: "row",
      justifyContent: "space-between",
    },
    cardHolderName: {
      color: theme.colors.text.inverse,
      ...getFontStyle("Montserrat", "400"),
      fontSize: theme.typography.fontSize.md,
    },
    cardExpiry: {
      color: theme.colors.text.inverse,
      ...getFontStyle("Montserrat", "400"),
      fontSize: theme.typography.fontSize.md,
    },
    cardBrand: {
      position: "absolute",
      top: 20,
      right: 20,
    },
    visaText: {
      color: theme.colors.text.inverse,
      ...getFontStyle("Montserrat", "600"),
      fontSize: theme.typography.fontSize.xl,
    },
    paypalCard: {
      backgroundColor: "#003087",
      alignItems: "center",
      justifyContent: "center",
    },
    paypalLogo: {
      color: theme.colors.text.inverse,
      ...getFontStyle("Montserrat", "500"),
      fontSize: 36,
      marginBottom: 10,
    },
    paypalTagline: {
      color: theme.colors.text.inverse,
      ...getFontStyle("Montserrat", "400"),
      fontSize: theme.typography.fontSize.md,
    },
    forgotPasswordLink: {
      alignItems: "center",
      marginTop: 10,
    },
    forgotPasswordText: {
      color: theme.colors.primary,
      ...getFontStyle("Montserrat", "500"),
      fontSize: theme.typography.fontSize.sm,
    },
    stripeCard: {
      backgroundColor: "#6772E5",
      alignItems: "center",
      justifyContent: "center",
    },
    stripeLogo: {
      color: theme.colors.text.inverse,
      ...getFontStyle("Montserrat", "600"),
      fontSize: 36,
      marginBottom: 10,
    },
    stripeTagline: {
      color: theme.colors.text.inverse,
      ...getFontStyle("Montserrat", "400"),
      fontSize: theme.typography.fontSize.md,
    },
    androidSpacer: {
      height: 100, // Add extra space at the bottom of the form
    },
    dropdownWrapper: {
      borderRadius: theme.borderRadius.md,
      overflow: "hidden",
      marginBottom: 15,
      backgroundColor: "white",
      ...theme.shadows.sm,
    },
    dropdown: {
      height: 70,
      width: "100%",
      borderWidth: 0,
      color: theme.colors.text.primary,
      ...getFontStyle("Montserrat", "normal"),
    },
  })
);
