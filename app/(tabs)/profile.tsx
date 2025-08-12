import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useRouter } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { getFontStyle } from "@/utils/fontHelper";
import { createThemedStyles, useTheme } from "../../hooks/useTheme";
import CustomButton from "../components/custombutton";

export default function EditProfileScreen() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [addressLine1, setAddressLine1] = useState("");
  const [addressLine2, setAddressLine2] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [country, setCountry] = useState("");
  const [zipCode, setZipCode] = useState("");
  const [carCount, setCarCount] = useState(0);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const { theme } = useTheme();
  const styles = useStyles();
  const router = useRouter();
  const navigation = useNavigation();

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: theme.animation.normal,
      useNativeDriver: true,
    }).start();
  }, []);

  const handleAddCar = () => {
    const nextCarNumber = carCount + 1;
    setCarCount(nextCarNumber);
    router.push({
      pathname: "/newcars",
      params: { carNumber: nextCarNumber },
    });
  };

  const navigateToSubscriptions = () => {
    router.push('/subscriptions');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Account</Text>
        <TouchableOpacity style={styles.shareButton}>
          <Ionicons name="share-social-outline" size={24} />
        </TouchableOpacity>
      </View>

      {/* Profile Picture */}
      {/* <View style={styles.editProfileImageSection}>
        <View style={styles.profileImageContainer}> */}
      {/* You can uncomment this and add your placeholder image */}
      {/* <Image 
            source={require('../assets/images/profile-placeholder.jpg')} 
            style={styles.profileImage}
          /> */}
      {/* </View>
        <TouchableOpacity>
          <Text style={styles.changePictureText}>Change Picture</Text>
        </TouchableOpacity>
      </View> */}

      {/* Form Fields */}
      <Animated.ScrollView
        style={[styles.formContainer, { opacity: fadeAnim }]}
        contentContainerStyle={styles.formContentContainer}
      >
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Username</Text>
          <TextInput
            style={styles.input}
            value={username}
            onChangeText={setUsername}
            placeholder="Username"
            placeholderTextColor={theme.colors.text.light}
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Email Id</Text>
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            placeholder="Email"
            keyboardType="email-address"
            autoCapitalize="none"
            placeholderTextColor={theme.colors.text.light}
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Phone Number</Text>
          <TextInput
            style={styles.input}
            value={phone}
            onChangeText={setPhone}
            placeholder="Phone Number"
            keyboardType="phone-pad"
            placeholderTextColor={theme.colors.text.light}
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Password</Text>
          <TextInput
            style={styles.input}
            value={password}
            onChangeText={setPassword}
            placeholder="Password"
            secureTextEntry
            placeholderTextColor={theme.colors.text.light}
          />
        </View>
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Address line 1 </Text>
          <TextInput
            style={styles.input}
            value={addressLine1}
            onChangeText={setAddressLine1}
            placeholder="Address line 1"
            keyboardType="default"
            autoCapitalize="none"
            placeholderTextColor={theme.colors.text.light}
          />
        </View>
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Address line 2 </Text>
          <TextInput
            style={styles.input}
            value={addressLine2}
            onChangeText={setAddressLine2}
            placeholder="Address line 2"
            keyboardType="default"
            autoCapitalize="none"
            placeholderTextColor={theme.colors.text.light}
          />
        </View>
        <View style={styles.inputContainer}>
          <Text style={styles.label}>City</Text>
          <TextInput
            style={styles.input}
            value={city}
            onChangeText={setCity}
            placeholder="City"
            keyboardType="default"
            autoCapitalize="none"
            placeholderTextColor={theme.colors.text.light}
          />
        </View>
        <View style={styles.inputContainer}>
          <Text style={styles.label}>State</Text>
          <TextInput
            style={styles.input}
            value={state}
            onChangeText={setState}
            placeholder="State"
            keyboardType="default"
            autoCapitalize="none"
            placeholderTextColor={theme.colors.text.light}
          />
        </View>
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Country</Text>
          <TextInput
            style={styles.input}
            value={country}
            onChangeText={setCountry}
            placeholder="Country"
            keyboardType="default"
            autoCapitalize="none"
            placeholderTextColor={theme.colors.text.light}
          />
        </View>
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Zip Code</Text>
          <TextInput
            style={styles.input}
            value={zipCode}
            onChangeText={setZipCode}
            placeholder="Zip Code"
            keyboardType="numeric"
            autoCapitalize="none"
            placeholderTextColor={theme.colors.text.light}
          />
        </View>


        <View style={styles.buttonContainer}>

       <CustomButton title="Update" onPress={()=>{}} style={{backgroundColor: theme.colors.primary}} icon ="person-outline" />
       <CustomButton title="Add Payment Method(s)" onPress={() => router.push("/paymentMethods")} style={{backgroundColor: theme.colors.primary}} icon="card-outline" />
       <CustomButton title="Add Car" onPress={handleAddCar} style={{backgroundColor: theme.colors.primary}} icon="car-sport-outline" />
        </View>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Subscription</Text>
          <TouchableOpacity 
            style={styles.subscriptionButton}
            onPress={navigateToSubscriptions}
          >
            <View style={styles.subscriptionInfo}>
              <Ionicons name="card-outline" size={24} color={theme.colors.primary} />
              <View style={styles.subscriptionTextContainer}>
                <Text style={styles.subscriptionTitle}>Manage Subscription</Text>
                <Text style={styles.subscriptionSubtitle}>View and update your subscription plan</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color={theme.colors.text.secondary} />
          </TouchableOpacity>
        </View>
      </Animated.ScrollView>
    </SafeAreaView>
  );
}

const useStyles = createThemedStyles((theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
      paddingBottom: 100,
    },
    header: {
      marginTop: Platform.OS === "android" ? 30 : 0,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingVertical: 15,
      paddingHorizontal: 15,
    },
    backButton: {
      padding: 5,
    },
    headerTitle: {
      ...getFontStyle("Montserrat", "500"),
      fontSize: theme.typography.fontSize.lg,
    },
    shareButton: {
      padding: 5,
    },
    buttonContainer: {
      flexDirection: "column",
      gap: theme.spacing.md,
      justifyContent: "center",
      alignItems: "center",
      marginTop: theme.spacing.md,
      marginBottom: theme.spacing.md,
    },
    editProfileImageSection: {
      alignItems: "center",
      paddingVertical: 20,
    },
    profileImageContainer: {
      width: 120,
      height: 120,
      borderRadius: theme.borderRadius.full,
      overflow: "hidden",
      borderWidth: 3,
      borderColor: "white",
    },
    profileImage: {
      width: "100%",
      height: "100%",
    },
    changePictureText: {
      marginTop: 10,
      fontSize: theme.typography.fontSize.md,
      ...getFontStyle("Montserrat", "500"),
    },
    formContainer: {
      flex: 1,
      padding: theme.spacing.lg,
    },
    formContentContainer: {
      paddingBottom: theme.spacing.xl,
    },
    inputContainer: {
      width: "100%",
      marginBottom: theme.spacing.lg,
      gap: 1,
    },
    label: {
      ...getFontStyle("Montserrat", "400"),
      fontSize: theme.typography.fontSize.md,
      color: theme.colors.text.secondary,
      marginBottom: 5,
    },
    input: {
      width: "100%",
      height: 45,
      borderRadius: theme.borderRadius.md,
      paddingHorizontal: theme.spacing.lg,
      backgroundColor: "white",
      fontSize: theme.typography.fontSize.sm,
      color: theme.colors.text.primary,
      ...getFontStyle("Montserrat", "400"),
    },
    button: {
      backgroundColor: theme.colors.primary,
      borderRadius: theme.borderRadius.md,
      paddingHorizontal: theme.components.button.paddingHorizontal,
      height: theme.components.button.height,
      alignItems: "center",
      justifyContent: "center",
      width: "100%",
      marginBottom: theme.spacing.md, // Added spacing between buttons
    },
    buttonText: {
      color: theme.colors.text.inverse,
      fontSize: theme.typography.fontSize.md,
      ...getFontStyle("Montserrat", "600"),
    },
    addCarButton: {
      backgroundColor: theme.colors.primary,
      borderRadius: theme.borderRadius.md,
      paddingHorizontal: theme.components.button.paddingHorizontal,
      height: theme.components.button.height,
      alignItems: "center",
      justifyContent: "center",
      width: "100%",
      marginBottom: theme.spacing.md,
    },
    addCarButtonText: {
      color: theme.colors.text.inverse,
      fontSize: theme.typography.fontSize.md,
      ...getFontStyle("Montserrat", "600"),
      textAlign: "center",
    },
    section: {
      marginBottom: 24,
      paddingHorizontal: 16,
    },
    sectionTitle: {
      fontSize: 18,
      fontWeight: '600',
      color: theme.colors.text.primary,
      marginBottom: 12,
    },
    subscriptionButton: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: theme.colors.card,
      borderRadius: 12,
      padding: 16,
      borderWidth: 1,
      borderColor: theme.colors.border,
    },
    subscriptionInfo: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    subscriptionTextContainer: {
      marginLeft: 12,
    },
    subscriptionTitle: {
      fontSize: 16,
      fontWeight: '500',
      color: theme.colors.text.primary,
      marginBottom: 2,
    },
    subscriptionSubtitle: {
      fontSize: 14,
      color: theme.colors.text.secondary,
    },
  })
);
