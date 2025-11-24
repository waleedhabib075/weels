import { Ionicons } from "@expo/vector-icons";
import { Picker } from "@react-native-picker/picker";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "../../../hooks/useTheme";
import BackButton from "../../components/BackButton";

// Create a simple global state for filters
let globalFilters: any = {};
let globalHasActiveFilters = false;

// Function to update global filters
function updateGlobalFilters(filters: any) {
  globalFilters = { ...filters };
  globalHasActiveFilters = Object.keys(filters).length > 0;
}

// Mock data for dropdowns
const VEHICLE_USES = ["Personal", "Business", "Ride Sharing", "Rental"];
const MAKES = ["Toyota", "Honda", "Ford", "BMW", "Mercedes", "Audi", "Tesla"];
const MODELS = ["Model S", "Model 3", "Camry", "Civic", "F-150", "X5", "A4"];
const TRIMS = ["Base", "Sport", "Luxury", "Performance", "Limited"];
const VEHICLE_TYPES = [
  "Sedan",
  "SUV",
  "Truck",
  "Hatchback",
  "Convertible",
  "Van",
];
const FUEL_TYPES = [
  "Gasoline",
  "Diesel",
  "Hybrid",
  "Electric",
  "Plug-in Hybrid",
];
const COLORS = ["Black", "White", "Silver", "Gray", "Red", "Blue", "Other"];
const SEATS = ["2", "4", "5", "6", "7", "8+"];

interface FilterScreenProps {
  onApplyFilters?: (filters: any) => void;
  initialFilters?: any;
}

export default function FilterScreen() {
  const params = useLocalSearchParams();
  const isNewSearch = params.tab === "new";

  // Form state
  const [filterName, setFilterName] = useState("");
  const [maxBudget, setMaxBudget] = useState("");
  const [vehicleUse, setVehicleUse] = useState("");
  const [make, setMake] = useState("");
  const [model, setModel] = useState("");
  const [minYear, setMinYear] = useState("");
  const [maxYear, setMaxYear] = useState("");
  const [trim, setTrim] = useState("");
  const [vehicleType, setVehicleType] = useState("");
  const [maxMileage, setMaxMileage] = useState("");
  const [fuelType, setFuelType] = useState("");
  const [exteriorColor, setExteriorColor] = useState("");
  const [interiorColor, setInteriorColor] = useState("");
  const [minSeats, setMinSeats] = useState("");

  const handleSave = () => {
    const filterData = {
      name: filterName,
      priceMax: maxBudget ? parseInt(maxBudget) : undefined,
      vehicleType: vehicleType ? [vehicleType] : [],
      manufacturer: make ? [make] : [],
      yearMin: minYear ? parseInt(minYear) : undefined,
      yearMax: maxYear ? parseInt(maxYear) : undefined,
      fuelType: fuelType ? [fuelType] : [],
    };

    updateGlobalFilters(filterData);
    // The BackButton component will handle the navigation
  };

  const renderPicker = (
    items: string[],
    selectedValue: string,
    onValueChange: (value: string) => void
  ) => (
    <View style={styles.pickerContainer}>
      <Picker
        selectedValue={selectedValue}
        onValueChange={onValueChange}
        style={styles.picker}
        dropdownIconColor="#666"
      >
        <Picker.Item label="Select..." value="" />
        {items.map((item) => (
          <Picker.Item key={item} label={item} value={item} />
        ))}
      </Picker>
    </View>
  );

  const router = useRouter();
  const { theme } = useTheme();
  const styles = getThemedStyles(theme);

  const handleBack = () => {
    router.back();
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
      <View style={styles.container}>
        {/* Fixed Header */}
        <View style={styles.header}>
          {!isNewSearch && (
            <TouchableOpacity onPress={handleBack} style={styles.backButton}>
              {/* <Ionicons
                name="arrow-back"
                size={24}
                color={theme.colors.text.primary}
              /> */}
            </TouchableOpacity>
          )}
          <Text style={styles.title}>
            {isNewSearch ? "NEW SEARCH FILTER" : "FILTER"}
          </Text>
          <View style={{ width: 40 }} />
        </View>

        {/* Fixed Section Title */}
        <View style={styles.sectionTitleContainer}>
          <Text style={styles.sectionTitle}>
            Enter Search Criteria and Filter Name
          </Text>
        </View>

        {/* Scrollable Content */}
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
        >
          <Text style={styles.label}>Name of filter</Text>
          <TextInput
            style={styles.input}
            value={filterName}
            onChangeText={setFilterName}
            placeholder="e.g., Family SUV, My Sports Car"
            placeholderTextColor="#999"
          />

          <Text style={styles.label}>Budget - maximum ($)</Text>
          <TextInput
            style={styles.input}
            value={maxBudget}
            onChangeText={setMaxBudget}
            keyboardType="numeric"
            placeholder="e.g., 50000"
            placeholderTextColor="#999"
          />

          <Text style={styles.label}>Vehicle Use</Text>
          {renderPicker(VEHICLE_USES, vehicleUse, setVehicleUse)}

          <Text style={styles.label}>Make</Text>
          {renderPicker(MAKES, make, setMake)}

          <Text style={styles.label}>Model</Text>
          {renderPicker(MODELS, model, setModel)}

          <View style={styles.row}>
            <View style={styles.halfInputContainer}>
              <Text style={styles.label}>Year - earliest</Text>
              <TextInput
                style={[styles.input, styles.halfInput]}
                value={minYear}
                onChangeText={setMinYear}
                keyboardType="numeric"
                placeholder="e.g., 2015"
                placeholderTextColor="#999"
              />
            </View>
            <View style={styles.halfInputContainer}>
              <Text style={styles.label}>Year - latest</Text>
              <TextInput
                style={[styles.input, styles.halfInput]}
                value={maxYear}
                onChangeText={setMaxYear}
                keyboardType="numeric"
                placeholder="e.g., 2023"
                placeholderTextColor="#999"
              />
            </View>
          </View>

          <Text style={styles.label}>Trim</Text>
          {renderPicker(TRIMS, trim, setTrim)}

          <Text style={styles.label}>Vehicle Type</Text>
          {renderPicker(VEHICLE_TYPES, vehicleType, setVehicleType)}

          <Text style={styles.label}>Mileage - maximum</Text>
          <TextInput
            style={styles.input}
            value={maxMileage}
            onChangeText={setMaxMileage}
            keyboardType="numeric"
            placeholder="e.g., 50000"
            placeholderTextColor="#999"
          />

          <Text style={styles.label}>Fuel Type</Text>
          {renderPicker(FUEL_TYPES, fuelType, setFuelType)}

          <View style={styles.row}>
            <View style={styles.halfInputContainer}>
              <Text style={styles.label}>Color - exterior</Text>
              {renderPicker(COLORS, exteriorColor, setExteriorColor)}
            </View>
            <View style={styles.halfInputContainer}>
              <Text style={styles.label}>Color - interior</Text>
              {renderPicker(COLORS, interiorColor, setInteriorColor)}
            </View>
          </View>

          <Text style={styles.label}>Seats - minimum</Text>
          {renderPicker(SEATS, minSeats, setMinSeats)}

          <View style={{ height: 100 }} />
        </ScrollView>

        {/* Fixed Footer */}
        <View style={styles.footer}>
          <TouchableOpacity
            style={styles.saveButton}
            onPress={() => {
              handleSave();
              router.push("/(tabs)/search/search");
            }}
          >
            <Ionicons
              name="save-outline"
              size={20}
              color="#fff"
              style={styles.buttonIcon}
            />
            <Text style={styles.saveButtonText}>Save</Text>
          </TouchableOpacity>
        </View>
      </View>
      <BackButton
        text="Back"
        position="bottom-left"
        onPress={() => router.push("/(tabs)/carsearch")}
      />
    </SafeAreaView>
  );
}

const getThemedStyles = (theme: any) =>
  StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    header: {
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      alignSelf: "center",
      padding: 16,
      paddingTop: Platform.OS === "ios" ? 50 : 16,
      backgroundColor: theme.colors.background,
      borderBottomWidth: 1,
      borderBottomColor: theme.colors.border,
      zIndex: 10,
    },
    backButton: {
      padding: 8,
    },
    title: {
      fontSize: 24,
      fontWeight: "bold",
      color: "#0f9336", // Using the app's tint color
      textAlign: "center",
      flex: 1,
    },
    scrollView: {
      flex: 1,
      paddingTop: 120, // Space for fixed header and section title
    },
    sectionTitleContainer: {
      position: "absolute",
      top: 70, // Height of header
      left: 0,
      right: 0,
      backgroundColor: theme.colors.background,
      padding: 16,
      zIndex: 10,
      borderBottomWidth: 1,
      borderBottomColor: theme.colors.border,
    },
    scrollContent: {
      padding: 16,
      paddingBottom: 100, // Space for fixed footer
    },
    sectionTitle: {
      fontSize: 16,
      fontWeight: "600",
      marginBottom: 20,
      color: theme.colors.text.primary,
      fontFamily: "Montserrat-SemiBold",
    },
    label: {
      fontSize: 14,
      color: theme.colors.text.secondary,
      marginBottom: 8,
      fontFamily: theme.typography.fontFamily.primary,
      marginTop: 12,
    },
    input: {
      borderWidth: 1,
      borderColor: theme.colors.border,
      borderRadius: 8,
      padding: 12,
      marginBottom: 16,
      fontSize: 16,
      backgroundColor: theme.colors.surface,
      color: theme.colors.text.primary,
    },
    pickerContainer: {
      borderWidth: 1,
      borderColor: theme.colors.border,
      borderRadius: 8,
      marginBottom: 8,
      backgroundColor: "#f9f9f9",
      overflow: "hidden",
    },
    picker: {
      height: 50,
      width: "100%",
    },
    row: {
      flexDirection: "row",
      justifyContent: "space-between",
    },
    halfInputContainer: {
      width: "48%",
    },
    halfInput: {
      width: "100%",
    },
    footer: {
      position: "absolute",
      bottom: 0,
      left: 0,
      right: 0,
      padding: 16,
      borderTopWidth: 1,
      borderTopColor: theme.colors.border,
      backgroundColor: theme.colors.background,
      paddingBottom: Platform.OS === "ios" ? 30 : 16,
      zIndex: 10,
    },
    saveButton: {
      flexDirection: "row",
      backgroundColor: theme.colors.primary,
      borderRadius: 8,
      paddingVertical: 12,
      paddingHorizontal: 24,
      width: "50%",
      alignSelf: "center",
      alignItems: "center",
      justifyContent: "center",
      marginBottom: Platform.OS === "ios" ? 20 : 0,
    },
    buttonIcon: {
      marginRight: 8,
      alignSelf: "center",
    },
    saveButtonDisabled: {
      backgroundColor: theme.colors.disabled,
      opacity: 0.6,
    },
    saveButtonText: {
      color: theme.colors.text.inverse,
      fontSize: 16,
      fontWeight: "700",
      textAlignVertical: "center",
      includeFontPadding: false,
      lineHeight: 20,
      textTransform: "uppercase",
    },
  });
