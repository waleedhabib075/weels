import { getFontStyle } from "@/utils/fontHelper";
import { Ionicons } from "@expo/vector-icons";
import { Picker } from "@react-native-picker/picker";
import { useLocalSearchParams, useRouter } from "expo-router";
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
import { createThemedStyles, useTheme } from "../../hooks/useTheme";
import BackButton from "../components/BackButton";
import CreditCardBrand from "../components/CreditCardBrand";
import CustomBottomNavigation from "../components/customBottomNavigation";
import PaymentButton from "../components/paymentbutton";
import SubButton from "../components/subbutton";

type PaymentMethod = "paypal" | "stripe" | "card" | "Bank Transfer";
type PaymentScreen = "methods" | "form";

// Function to get card brand title based on card number
const getCardBrandTitle = (cardNumber: string): string => {
  const cleanNumber = cardNumber.replace(/\s/g, "");

  if (cleanNumber.length === 0) {
    return "Card";
  }

  // Visa: starts with 4
  if (cleanNumber.startsWith("4")) {
    return "Visa";
  }

  // Mastercard: starts with 51-55, 2221-2720
  if (
    (cleanNumber.length >= 2 &&
      cleanNumber.substring(0, 2) >= "51" &&
      cleanNumber.substring(0, 2) <= "55") ||
    (cleanNumber.length >= 4 &&
      cleanNumber.substring(0, 4) >= "2221" &&
      cleanNumber.substring(0, 4) <= "2720")
  ) {
    return "Mastercard";
  }

  // For other card numbers
  return "Card";
};

export default function PaymentScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const styles = useStyles();

  // Get selected plan from params
  const { selectedPlan } = useLocalSearchParams<{ selectedPlan: string }>();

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

  // Billing Address states
  const [billingFirstName, setBillingFirstName] = useState("");
  const [billingLastName, setBillingLastName] = useState("");
  const [billingAddress, setBillingAddress] = useState("");
  const [billingCity, setBillingCity] = useState("");
  const [billingState, setBillingState] = useState("");
  const [billingZip, setBillingZip] = useState("");
  const [billingCountry, setBillingCountry] = useState("United States");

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

  // Get amount based on selected plan
  const getPlanAmount = (plan: string) => {
    switch (plan) {
      case "search":
      case "sale":
      case "repair":
        return "20.00";
      case "comprehensive":
        return "40.00";
      default:
        return "50.00"; // fallback
    }
  };

  const handleSelectPaymentMethod = (method: PaymentMethod) => {
    setSelectedMethod(method);
    setCurrentScreen("form");
  };

  const handleBackToMethods = () => {
    setCurrentScreen("methods");
  };

  const handleConfirmPayment = () => {
    const amount = getPlanAmount(selectedPlan || "comprehensive");
    Alert.alert("Payment Sent", `You have successfully subscribed for $${amount} per month.`, [
      {
        text: "OK",
        onPress: () => router.push({
          pathname: "/subscriptions",
          params: { paymentSuccess: "true", selectedPlan: selectedPlan, amount: amount }
        }),
      },
    ]);
  };

  const handleBankTransferSubmit = async () => {
    if (!termsAccepted) {
      Alert.alert("Error", "Please accept the terms and conditions");
      return;
    }

    // Validate all required fields
    if (
      !accountHolderName ||
      !accountNumber ||
      !routingNumber ||
      !billingFirstName ||
      !billingLastName ||
      !billingAddress ||
      !billingCity ||
      !billingState ||
      !billingZip ||
      !billingCountry
    ) {
      Alert.alert("Error", "Please fill in all required fields");
      return;
    }

    try {
      // Get the amount from the selected plan
      const amount = getPlanAmount(selectedPlan || "comprehensive");

      await processACHTransaction(
        {
          accountType,
          routingNumber,
          accountNumber,
          nameOnAccount: accountHolderName,
          firstName: billingFirstName,
          lastName: billingLastName,
          address: billingAddress,
          city: billingCity,
          state: billingState,
          zip: billingZip,
          country: billingCountry,
        },
        amount
      );
      // Navigate to subscriptions with success message
      const planAmount = getPlanAmount(selectedPlan || "comprehensive");
      Alert.alert("Payment Sent", `You have successfully subscribed for $${planAmount} per month.`, [
        {
          text: "OK",
          onPress: () => router.push({
            pathname: "/subscriptions",
            params: { paymentSuccess: "true", selectedPlan: selectedPlan, amount: planAmount }
          }),
        },
      ]);
    } catch (error) {
      console.error("Bank transfer error:", error);
      Alert.alert(
        "Error",
        "Failed to process bank transfer. Please try again."
      );
    }
  };
  const validateCardNumber = (
    cardNumber: string
  ): { valid: boolean; type: string } => {
    // Remove any non-digit characters
    const cleanNumber = cardNumber.replace(/\D/g, "");

    // Check if it's a valid length
    if (cleanNumber.length < 13 || cleanNumber.length > 16) {
      return { valid: false, type: "invalid_length" };
    }

    // Luhn algorithm validation
    let sum = 0;
    let shouldDouble = false;

    for (let i = cleanNumber.length - 1; i >= 0; i--) {
      let digit = parseInt(cleanNumber[i]);

      if (shouldDouble) {
        digit *= 2;
        if (digit > 9) digit -= 9;
      }

      sum += digit;
      shouldDouble = !shouldDouble;
    }

    // Determine card type based on BIN
    const cardType = (() => {
      const firstDigit = cleanNumber[0];
      const firstTwoDigits = cleanNumber.substring(0, 2);

      if (firstDigit === "4") return "Visa";
      if (firstTwoDigits >= "51" && firstTwoDigits <= "55") return "MasterCard";
      if (firstTwoDigits === "34" || firstTwoDigits === "37")
        return "American Express";
      if (firstDigit === "6") return "Discover";
      return "Unknown";
    })();

    return { valid: sum % 10 === 0, type: cardType };
  };

  const processCreditCardTransaction = async (
    cardDetails: {
      cardNumber: string;
      expiryDate: string;
      cvv: string;
      cardholderName: string;
      firstName: string;
      lastName: string;
      address: string;
      city: string;
      state: string;
      zip: string;
      country: string;
    },
    amount: string
  ) => {
    // Validate card number using Luhn algorithm
    const cardValidation = validateCardNumber(cardDetails.cardNumber);
    if (!cardValidation.valid) {
      throw new Error(
        `Invalid card number. ${cardValidation.type} card detected.`
      );
    }

    // Validate expiry date format
    const expiryRegex = /^(0[1-9]|1[0-2])\/\d{2}$/;
    if (!expiryRegex.test(cardDetails.expiryDate)) {
      throw new Error("Invalid expiry date format. Must be MM/YY.");
    }

    // Validate CVV format
    if (!/^\d{3,4}$/.test(cardDetails.cvv)) {
      throw new Error("Invalid CVV format. Must be 3-4 digits.");
    }

    // Validate expiry date is in the future
    const [month, year] = cardDetails.expiryDate.split("/");
    const expiryDateObj = new Date(2000 + parseInt(year), parseInt(month) - 1);
    if (expiryDateObj < new Date()) {
      throw new Error("Card has expired.");
    }

    // Validate cardholder name
    if (!cardDetails.cardholderName.trim()) {
      throw new Error("Cardholder name is required.");
    }

    // Validate billing address
    if (
      !cardDetails.address ||
      !cardDetails.city ||
      !cardDetails.state ||
      !cardDetails.zip
    ) {
      throw new Error("Complete billing address is required.");
    }

    const url = "https://api.authorize.net/xml/v1/request.api";
    const requestPayload = {
      createTransactionRequest: {
        merchantAuthentication: {
          name: "39a2SjMRf",
          transactionKey: "3a8Hf3hG95n7hC88",
        },
        refId: "123456",
        transactionRequest: {
          transactionType: "authCaptureTransaction",
          amount,
          payment: {
            creditCard: {
              cardNumber: cardDetails.cardNumber,
              expirationDate: cardDetails.expiryDate,
              cardCode: cardDetails.cvv,
              cardholderAuthentication: {
                authenticationIndicator: "05", // E-commerce transaction
                cardholderAuthenticationValue: "", // Optional for test mode
              },
            },
          },
          billTo: {
            firstName: cardDetails.firstName,
            lastName: cardDetails.lastName,
            address: cardDetails.address,
            city: cardDetails.city,
            state: cardDetails.state,
            zip: cardDetails.zip,
            country: cardDetails.country,
          },
          transactionSettings: {
            setting: [
              {
                settingName: "duplicateWindow",
                settingValue: "60",
              },
              {
                settingName: "testRequest",
                settingValue: "true",
              },
            ],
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
      console.error("Error processing credit card transaction:", error);
      throw error;
    }
  };

  const processACHTransaction = async (
    bankAccountDetails: {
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
    },
    amount: string
  ) => {
    // Validate routing number format
    const routingNumberRegex = /^\d{9}$/;
    if (!routingNumberRegex.test(bankAccountDetails.routingNumber)) {
      throw new Error("Invalid routing number format. Must be 9 digits.");
    }

    // Validate account number format
    if (
      bankAccountDetails.accountNumber.length < 4 ||
      bankAccountDetails.accountNumber.length > 17
    ) {
      throw new Error("Account number must be between 4 and 17 digits.");
    }

    // Validate account type
    const validAccountTypes = ["checking", "savings", "businessChecking"];
    if (!validAccountTypes.includes(bankAccountDetails.accountType)) {
      throw new Error(
        "Invalid account type. Must be checking, savings, or businessChecking."
      );
    }

    const url = "https://api.authorize.net/xml/v1/request.api";
    const requestPayload = {
      createTransactionRequest: {
        merchantAuthentication: {
          name: "39a2SjMRf", // API Login ID
          transactionKey: "3a8Hf3hG95n7hC88", // Transaction Key
        },
        refId: "123456",
        transactionRequest: {
          transactionType: "authCaptureTransaction",
          amount,
          payment: {
            bankAccount: {
              accountType: bankAccountDetails.accountType,
              routingNumber: bankAccountDetails.routingNumber,
              accountNumber: bankAccountDetails.accountNumber,
              nameOnAccount: bankAccountDetails.nameOnAccount,
              echeckType: "WEB", // Web-Initiated Entry for online transactions
              bankName: "Test Bank", // Optional but recommended
              checkNumber: "1001", // Required for WEB transactions
              accountName: bankAccountDetails.nameOnAccount, // Optional but recommended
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
          transactionSettings: {
            setting: [
              {
                settingName: "duplicateWindow",
                settingValue: "60", // 60 seconds duplicate window
              },
              {
                settingName: "testRequest",
                settingValue: "true", // Enable test mode
              },
            ],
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

      // Store transaction details in Authorize.net's system
      if (data.transactionResponse && data.transactionResponse.transId) {
        const transactionId = data.transactionResponse.transId;

        // Store transaction details using Authorize.net's Transaction Details API
        const detailsUrl = "https://api.authorize.net/xml/v1/request.api";
        const detailsPayload = {
          getTransactionDetailsRequest: {
            merchantAuthentication: {
              name: "39a2SjMRf",
              transactionKey: "3a8Hf3hG95n7hC88",
            },
            transId: transactionId,
          },
        };

        try {
          const detailsResponse = await fetch(detailsUrl, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(detailsPayload),
          });

          if (!detailsResponse.ok) {
            console.error(
              `Failed to store transaction details: ${detailsResponse.status}`
            );
          }
        } catch (detailsError) {
          console.error("Error storing transaction details:", detailsError);
        }
      }

      return data;
    } catch (error) {
      console.error("Error processing ACH transaction:", error);
      throw error;
    }
  };

  const renderPaymentMethodsScreen = () => {
    const planAmount = getPlanAmount(selectedPlan || "comprehensive");
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          {/* <Text style={styles.pageTitle}>PAYMENT METHODS</Text> */}
        </View>

        <View style={styles.content}>
          {/* Subscription Amount Display */}
          <View style={styles.amountDisplay}>
            <Text style={styles.amountLabel}>Subscription Amount</Text>
            <Text style={styles.amountValue}>${planAmount} per month</Text>
          </View>

          <View style={styles.methodButtonContainer}>
            <View style={styles.content}>
              <Text style={styles.title}>Alternatives</Text>
              <Text style={styles.description}>
                Enter the details for your preferred payment method.
              </Text>
              <View style={styles.methodButtonContainer}>
                <View style={styles.buttonRow}>
                  <PaymentButton
                    title="Bank"
                    onPress={() => handleSelectPaymentMethod("Bank Transfer")}
                    icon="business"
                    style={styles.paymentButton}
                  />
                  <PaymentButton
                    title="Card"
                    onPress={() => handleSelectPaymentMethod("card")}
                    icon="card"
                    style={styles.paymentButton}
                  />
                </View>
              </View>
            </View>
          </View>
        </View>
        {/* <BackButton
          text="Back"
          style={styles.backButton}
          position="bottom-left"
          onPress={() => router.push("/(tabs)/subscriptionspage")}
        /> */}
      </View>
    );
  };

  const renderCreditCardForm = () => {
    const planAmount = getPlanAmount(selectedPlan || "comprehensive");
    return (
      <View style={styles.formWrapper}>
        {/* Subscription Amount Display */}
        <View style={styles.amountDisplay}>
          <Text style={styles.amountLabel}>Subscription Amount</Text>
          <Text style={styles.amountValue}>${planAmount} per month</Text>
        </View>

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
            <CreditCardBrand
              cardNumber={cardNumber}
              size="large"
              variant="white"
            />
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
            <View style={styles.inputIconContainer}>
              {cardNumber.length > 0 ? (
                <CreditCardBrand
                  cardNumber={cardNumber}
                  size="small"
                  variant="blue"
                />
              ) : (
                <Ionicons
                  name="card-outline"
                  size={20}
                  color="#999"
                  style={styles.inputIcon}
                />
              )}
            </View>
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
                <Ionicons name="checkmark" size={16} color="#0f9336" />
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
                <Ionicons name="checkmark" size={16} color="#0f9336" />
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
            <View style={styles.inputIconContainer}>
              {cardNumber.length > 0 ? (
                <CreditCardBrand
                  cardNumber={cardNumber}
                  size="small"
                  variant="blue"
                />
              ) : (
                <Ionicons
                  name="card-outline"
                  size={20}
                  color="#999"
                  style={styles.inputIcon}
                />
              )}
            </View>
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
                <Ionicons name="checkmark" size={16} color="#0f9336" />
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
    const planAmount = getPlanAmount(selectedPlan || "comprehensive");
    return (
      <View style={styles.formWrapper}>
        {/* Subscription Amount Display */}
        <View style={styles.amountDisplay}>
          <Text style={styles.amountLabel}>Subscription Amount</Text>
          <Text style={styles.amountValue}>${planAmount} per month</Text>
        </View>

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

          <Text style={[styles.sectionTitle, { marginTop: 20 }]}>
            Billing Address
          </Text>

          <View style={styles.rowInputs}>
            <View style={styles.halfInput}>
              <Text style={styles.formLabel}>First Name</Text>
              <TextInput
                style={styles.textInput}
                placeholder="First Name"
                value={billingFirstName}
                onChangeText={setBillingFirstName}
              />
            </View>
            <View style={styles.halfInput}>
              <Text style={styles.formLabel}>Last Name</Text>
              <TextInput
                style={styles.textInput}
                placeholder="Last Name"
                value={billingLastName}
                onChangeText={setBillingLastName}
              />
            </View>
          </View>

          <Text style={styles.formLabel}>Address</Text>
          <TextInput
            style={styles.textInput}
            placeholder="Street Address"
            value={billingAddress}
            onChangeText={setBillingAddress}
          />

          <View style={styles.rowInputs}>
            <View style={[styles.halfInput, { marginRight: 10 }]}>
              <Text style={styles.formLabel}>City</Text>
              <TextInput
                style={styles.textInput}
                placeholder="City"
                value={billingCity}
                onChangeText={setBillingCity}
              />
            </View>
            <View style={[styles.halfInput, { marginLeft: 10 }]}>
              <Text style={styles.formLabel}>State</Text>
              <TextInput
                style={styles.textInput}
                placeholder="State"
                value={billingState}
                onChangeText={setBillingState}
              />
            </View>
          </View>

          <View style={styles.rowInputs}>
            <View style={[styles.halfInput, { marginRight: 10 }]}>
              <Text style={styles.formLabel}>ZIP Code</Text>
              <TextInput
                style={styles.textInput}
                placeholder="ZIP Code"
                keyboardType="number-pad"
                value={billingZip}
                onChangeText={setBillingZip}
              />
            </View>
            <View style={[styles.halfInput, { marginLeft: 10 }]}>
              <Text style={styles.formLabel}>Country</Text>
              <View style={styles.dropdownWrapper}>
                <Picker
                  selectedValue={billingCountry}
                  onValueChange={(itemValue) => setBillingCountry(itemValue)}
                  style={styles.dropdown}
                >
                  <Picker.Item label="United States" value="United States" />
                  <Picker.Item label="Canada" value="Canada" />
                  <Picker.Item label="United Kingdom" value="United Kingdom" />
                  <Picker.Item label="Australia" value="Australia" />
                  <Picker.Item label="Other" value="Other" />
                </Picker>
              </View>
            </View>
          </View>

          <View style={styles.termsContainer}>
            <Pressable
              style={styles.checkbox}
              onPress={() => setTermsAccepted(!termsAccepted)}
            >
              {termsAccepted && (
                <Ionicons name="checkmark" size={16} color="#0f9336" />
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
        <Text style={styles.pageTitle}>
          {currentScreen === "form"
            ? selectedMethod === "card"
              ? "CREDIT CARD"
              : selectedMethod === "Bank Transfer"
                ? "BANK ACCOUNT"
                : selectedMethod === "paypal"
                  ? "PAYPAL"
                  : selectedMethod === "stripe"
                    ? "STRIPE"
                    : "PAYMENT METHODS"
            : "PAYMENT METHODS"}
        </Text>
        {currentScreen === "form" && selectedMethod === "card" && (
          <Text style={styles.brandTitle}>Input Card Details</Text>
        )}
      </View>

      {/* Render form or methods screen */}
      {currentScreen === "form" ? (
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
          {renderPaymentForm()}
        </ScrollView>
      ) : (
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
          {renderPaymentMethodsScreen()}
        </ScrollView>
      )}

      {/* Only show confirmation button when keyboard is not visible on Android or on iOS */}
      {currentScreen === "form" &&
        !(Platform.OS === "android" && isKeyboardVisible) && (
          <View style={styles.buttonContainer}>
            <SubButton
              title="Submit"
              icon="card"
              onPress={handleConfirmPayment}
              style={styles.submitButton}
            />
          </View>
        )}

      {/* Back Button - context aware */}
      <BackButton
        text="Back"
        position="bottom-left"
        onPress={() => {
          if (currentScreen === "form") {
            // If on a payment form, go back to method selection
            setCurrentScreen("methods");
          } else {
            // If on method selection, go back to subscriptions
            router.push("/subscriptions");
          }
        }}
      />

      <CustomBottomNavigation />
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
    scrollContent: {
      paddingBottom: 120,
    },
    keyboardOpenContent: {
      paddingBottom: 200, // Extra padding when keyboard is open on Android
    },
    header: {
      paddingTop: Platform.OS === "ios" ? 100 : 90,
      alignItems: "center",
    },

    pageTitle: {
      fontSize: 28,
      fontWeight: "bold",
      color: "#0f9336",
      textAlign: "center",
      marginBottom: 10,
    },
    brandTitle: {
      fontSize: 22,
      fontWeight: "600",
      color: "#1a1a1a",
      textAlign: "center",
      marginTop: 10, // Push away from CREDIT CARD
      marginBottom: 15, // Bring closer to card image
      letterSpacing: 1,
    },

    content: {
      flex: 1,
      alignItems: "center",
      paddingHorizontal: 32,
    },

    title: {
      fontSize: 22,
      fontWeight: "600",
      color: "#1a1a1a",
      textAlign: "center",
      lineHeight: 28,
      marginBottom: 110, // match pageTitle
    },

    description: {
      fontSize: 16,
      color: "#4a4a4a",
      textAlign: "center",
      lineHeight: 24,
      paddingHorizontal: 20,
      marginBottom: 110, // match above
    },

    // ... existing code ...
    // ... existing code ...
    methodButtonContainer: {
      width: "100%",
      maxWidth: 400,
    },
    buttonRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 8,
      textAlign: "center",
      width: "100%",
    },
    // ... existing code ...
    // ... existing code ...
    // ... existing code ...
    paymentButton: {
      backgroundColor: theme.colors.primary,
      width: "48%",
      textAlign: "center",
      borderRadius: theme.borderRadius.md,
      minHeight: 50,
      letterSpacing: 0.5,
      flexDirection: "row",
      alignItems: "center", // vertical centering
      justifyContent: "center", // horizontal centering
      paddingHorizontal: 8,
    },

    // ... existing code ...
    // ... existing code ...
    // ... existing code ...
    sectionTitle: {
      fontSize: 18,
      fontWeight: "600",
      color: theme.colors.text,
      marginTop: 20,
      marginBottom: 15,
    },

    infoTitle: {
      ...getFontStyle("Montserrat", "600"),
      fontSize: theme.typography.fontSize.lg,
      marginBottom: 25,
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
    inputIconContainer: {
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
    buttonContainer: {
      position: "absolute",
      bottom: 80,
      left: 0,
      right: 0,
      zIndex: 999,
      alignItems: "center",
      paddingHorizontal: 20,
      flexDirection: "column", // Stack buttons vertically
    },
    submitButton: {
      width: 200, // Smaller horizontal size
      marginBottom: 30,
    },
    backButton: {
      // Back button styling handled by BackButton component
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
    amountDisplay: {
      backgroundColor: "#e8f5e8",
      borderRadius: theme.borderRadius.md,
      padding: 20,
      marginBottom: 20,
      alignItems: "center",
      borderWidth: 1,
      borderColor: "#0f9336",
    },
    amountLabel: {
      fontSize: 16,
      color: "#0f9336",
      fontWeight: "600",
      marginBottom: 5,
    },
    amountValue: {
      fontSize: 24,
      color: "#0f9336",
      fontWeight: "bold",
    },
  })
);
