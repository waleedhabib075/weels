"use client";

import { getFontStyle } from "@/utils/fontHelper";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  Image,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Animated, { FadeIn, FadeOut, Layout } from "react-native-reanimated";
import { cars } from "../constants/cars";
import { useCarSearch } from "../context/preferencesContext";
import { createThemedStyles, useTheme } from "../hooks/useTheme";
import { filterCars } from "../utils/carFilterUtils";
import { updateGlobalFilters } from "./(tabs)/search/search";

type FilterLevel =
  | "main" // Original filter editing screen
  | "newSearchFilter" // New search filter main screen
  | "savedSearchFilter" // Saved search filter main screen
  | "newPrimary" // New search primary filters
  | "newSecondary" // New search secondary filters
  | "newTertiary" // New search tertiary filters
  | "savedPrimary" // Saved search primary filters
  | "savedSecondary" // Saved search secondary filters
  | "savedTertiary" // Saved search tertiary filters
  | "searchFilter1"
  | "primary"
  | "secondary"
  | "tertiary"
  | "savedSearches"
  | "savedFilter1"
  | "searchFilter2"
  | "savedFilter2";

interface CurrentFilters {
  priceMin: number;
  priceMax: number;
  vehicleType: string[];
  manufacturer: string[];
  yearMin: number;
  yearMax: number;
  fuelType: string[];
}

export default function FiltersScreen() {
  const { theme } = useTheme();
  const styles = useStyles();
  const router = useRouter();
  const { level } = useLocalSearchParams<{ level: string }>();
  const { filters, updateFilter } = useCarSearch();

  const [currentLevel, setCurrentLevel] = useState<FilterLevel>(
    (level as FilterLevel) || "main"
  );
  const [matchingCars, setMatchingCars] = useState<number>(0);
  const [editingField, setEditingField] = useState<keyof typeof filters | null>(
    null
  );

  // Add these state variables after the existing ones
  const [currentFilters, setCurrentFilters] = useState<CurrentFilters>({
    priceMin: 0,
    priceMax: 500000,
    vehicleType: [],
    manufacturer: [],
    yearMin: 2015,
    yearMax: 2024,
    fuelType: [],
  });

  // Add function to update current filters
  const updateCurrentFilter = (key: string, value: any) => {
    setCurrentFilters((prev: CurrentFilters) => ({
      ...prev,
      [key]: value,
    }));
  };

  useEffect(() => {
    const matchedCars = filterCars(cars, filters);
    setMatchingCars(matchedCars.length);
  }, [filters]);

  useEffect(() => {
    if (level) {
      setCurrentLevel(level as FilterLevel);
    }
  }, [level]);

  const navigateToLevel = (newLevel: FilterLevel) => {
    setCurrentLevel(newLevel);
  };

  // Update the goBackToSearch function to apply filters
  const goBackToSearch = () => {
    // Update global filters instead of using window events
    updateGlobalFilters(currentFilters);
    router.back();
  };

  // Original filter editing functions
  const handleEditPress = (field: keyof typeof filters) => {
    setEditingField(editingField === field ? null : field);
  };

  const formatFieldName = (field: string): string => {
    return field.charAt(0).toUpperCase() + field.slice(1);
  };

  const displayFilterValue = (
    field: keyof typeof filters,
    value: any
  ): string => {
    if (field === "minPrice" || field === "maxPrice") {
      return `$${Number(value).toLocaleString()}`;
    }
    if (Array.isArray(value)) {
      return value.join(", ");
    }
    return value;
  };

  const getOptions = (fieldName: string) => {
    switch (fieldName) {
      case "category":
        return [
          "SUV",
          "Sedan",
          "Hatchback",
          "Sports Car",
          "Muscle Car",
          "Truck",
          "Luxury",
          "Electric",
          "Convertible",
        ];
      case "engine":
        return [
          "Gas - 4 Cylinder",
          "Gas - V6",
          "Gas - V8",
          "Gas - Turbo/Supercharged",
          "Electric",
          "Hybrid",
        ];
      case "transmission":
        return ["Automatic", "Manual"];
      case "drivetrain":
        return ["FWD", "RWD", "AWD", "4WD"];
      case "manufacturer":
        return [
          "Toyota",
          "Ford",
          "Honda",
          "Chevrolet",
          "Ferrari",
          "Nissan",
          "BMW",
          "Mercedes-Benz",
          "Volkswagen",
          "Lamborghini",
          "Mazda",
          "Rolls-Royce",
          "Hyundai",
          "Ram",
          "Bentley",
          "Subaru",
          "Kia",
          "Tesla",
        ];
      case "color":
        return [
          "Red",
          "Blue",
          "Green",
          "Yellow",
          "Black",
          "White",
          "Grey",
          "Silver",
          "Orange",
          "Purple",
          "Brown",
          "Pink",
        ];
      default:
        return [];
    }
  };

  const renderDropdownEditor = (field: keyof typeof filters) => {
    if (editingField !== field) return null;

    const isMultiSelect = [
      "category",
      "manufacturer",
      "engine",
      "transmission",
      "drivetrain",
      "color",
    ].includes(field);
    const isPriceInput = field === "minPrice" || field === "maxPrice";
    const options = getOptions(field);

    const handleOptionToggle = (option: string) => {
      const currentValues = filters[field] as string[];
      const newValues = currentValues.includes(option)
        ? currentValues.filter((v) => v !== option)
        : [...currentValues, option];

      updateFilter(field, newValues);
    };

    const handleOptionSelect = (option: string) => {
      updateFilter(field, [option]);
    };

    const isOptionSelected = (option: string) => {
      const currentValues = filters[field] as string[];
      return currentValues.includes(option);
    };

    return (
      <Animated.View
        style={styles.dropdownEditor}
        layout={Layout.duration(300)}
        entering={FadeIn.duration(300)}
        exiting={FadeOut.duration(300)}
      >
        {isPriceInput ? (
          <View style={styles.priceInputContainer}>
            <View style={styles.priceInputRow}>
              <TextInput
                style={styles.priceInput}
                value={filters[field].toString()}
                onChangeText={(text) => updateFilter(field, Number(text) || 0)}
                keyboardType="numeric"
                placeholder={`${field === "minPrice" ? "Min" : "Max"} Price`}
                placeholderTextColor={theme.colors.text.light}
              />
            </View>
          </View>
        ) : field === "color" ? (
          <ScrollView style={styles.optionsScrollView} horizontal={false}>
            <View style={styles.colorGridContainer}>
              {options.map((color) => (
                <Pressable
                  key={color}
                  style={[
                    styles.colorGridItem,
                    { backgroundColor: color.toLowerCase() },
                    isOptionSelected(color) ? styles.selectedColorOption : null,
                  ]}
                  onPress={() => handleOptionSelect(color)}
                >
                  {isOptionSelected(color) && (
                    <View style={styles.checkmark}>
                      <Text style={styles.checkmarkText}>✓</Text>
                    </View>
                  )}
                </Pressable>
              ))}
            </View>
          </ScrollView>
        ) : (
          <ScrollView style={styles.optionsScrollView} horizontal={false}>
            {options.map((option) => (
              <Pressable
                key={option}
                style={[
                  styles.optionButton,
                  isMultiSelect
                    ? isOptionSelected(option)
                      ? styles.selectedOption
                      : null
                    : filters[field][0] === option
                      ? styles.selectedOption
                      : null,
                ]}
                onPress={() =>
                  isMultiSelect
                    ? handleOptionToggle(option)
                    : handleOptionSelect(option)
                }
              >
                <Text
                  style={[
                    styles.optionText,
                    isMultiSelect
                      ? isOptionSelected(option)
                        ? styles.selectedOptionText
                        : null
                      : filters[field][0] === option
                        ? styles.selectedOptionText
                        : null,
                  ]}
                >
                  {option}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
        )}
      </Animated.View>
    );
  };

  // Navigation flow header component with back to search
  const renderNavigationHeader = (title: string) => (
    <View style={styles.navigationHeaderContainer}>
      <View style={styles.filterHeaderRow}>
        <TouchableOpacity
          onPress={goBackToSearch}
          style={styles.backToSearchButton}
        >
          <Ionicons name="arrow-back" size={24} color="#0f9336" />
          <Text style={styles.backToSearchText}>Back to Search</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.titleCard}>
        <Text style={styles.navigationHeaderText}>{title}</Text>
      </View>
    </View>
  );

  // Original filter editing screen (main)
  const renderMainFilterScreen = () => (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => router.back()}>
          <Image
            source={require("../assets/images/back.png")}
            style={styles.icon}
          />
        </TouchableOpacity>
        <Text style={styles.headerText}>Your Preferences</Text>
        <TouchableOpacity onPress={() => router.push("/carsSwipers")}>
          <Text style={styles.headerText}>Skip</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView}>
        <View style={styles.contentContainer}>
          <Text style={styles.subtitle}>
            Review and edit your car preferences
          </Text>

          {Object.entries(filters).map(([key, value]) => {
            const field = key as keyof typeof filters;

            if (["price", "body"].includes(field)) return null;

            return (
              <View key={field}>
                <Animated.View
                  style={[
                    styles.filterItem,
                    editingField === field && styles.activeFilterItem,
                  ]}
                  entering={FadeIn.duration(300).delay(
                    150 * Object.keys(filters).indexOf(field)
                  )}
                  layout={Layout.duration(300)}
                >
                  <TouchableOpacity
                    style={styles.filterItemTouchable}
                    onPress={() => handleEditPress(field)}
                    activeOpacity={0.7}
                  >
                    <View style={styles.filterHeader}>
                      <Text style={styles.filterLabel}>
                        {formatFieldName(field)}
                      </Text>
                    </View>
                    <Text style={styles.filterValue}>
                      {displayFilterValue(field, value)}
                    </Text>
                  </TouchableOpacity>
                </Animated.View>

                {renderDropdownEditor(field)}
              </View>
            );
          })}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Text style={styles.matchCount}>
          {matchingCars} {matchingCars === 1 ? "car matches" : "cars match"}{" "}
          your preferences
        </Text>
        <TouchableOpacity
          style={styles.showCarsButton}
          onPress={() => router.push("/carsSwipers")}
        >
          <Text style={styles.showCarsButtonText}>Show Vehicles</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  // NEW SEARCH FILTER SCREENS
  const renderNewSearchFilter = () => (
    <View style={styles.container}>
      {renderNavigationHeader("New Search Filters")}

      <View style={styles.levelContainer}>
        <TouchableOpacity
          style={styles.levelCard}
          onPress={() => navigateToLevel("newPrimary")}
        >
          <Text style={styles.levelCardText}>Primary</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.levelCard}
          onPress={() => navigateToLevel("newSecondary")}
        >
          <Text style={styles.levelCardText}>Secondary</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.levelCard}
          onPress={() => navigateToLevel("newTertiary")}
        >
          <Text style={styles.levelCardText}>Tertiary</Text>
        </TouchableOpacity>
      </View>

      {/* Apply Filters Button */}
      <View style={styles.applyButtonContainer}>
        <TouchableOpacity style={styles.applyButton} onPress={goBackToSearch}>
          <Text style={styles.applyButtonText}>Create New Search</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  // SAVED SEARCH FILTER SCREENS
  const renderSavedSearchFilter = () => (
    <View style={styles.container}>
      {renderNavigationHeader("Saved Search Filters")}

      {/* Show only Car Type 1 and Car Type 2 for saved search filter */}
      <View style={styles.savedSearchContainer}>
        <TouchableOpacity
          style={styles.savedSearchCard}
          onPress={goBackToSearch}
        >
          <Text style={styles.savedSearchTitle}>Car Type 1</Text>
          <Text style={styles.savedSearchOption}>Make</Text>
          <Text style={styles.savedSearchOption}>Model</Text>
          <Text style={styles.savedSearchOption}>Year range</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.savedSearchCard}
          onPress={goBackToSearch}
        >
          <Text style={styles.savedSearchTitle}>Car Type 2</Text>
          <Text style={styles.savedSearchOption}>Make</Text>
          <Text style={styles.savedSearchOption}>Model</Text>
          <Text style={styles.savedSearchOption}>Year range</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  // NEW SEARCH SPECIFIC FILTER SCREENS
  const renderNewPrimaryFilters = () => (
    <View style={styles.container}>
      <View style={styles.filterBackHeader}>
        <TouchableOpacity
          onPress={() => {
            console.log("Filters: Navigating to search");
            router.replace("/(tabs)/search");
          }}
          style={styles.filterBackButton}
        >
          <Ionicons name="arrow-back" size={24} color="#0f9336" />
          <Text style={styles.filterBackText}>Back</Text>
        </TouchableOpacity>
        <Text style={styles.specificFilterTitle}>
          New Search - Primary Filters
        </Text>
      </View>

      <ScrollView style={styles.scrollView}>
        <View style={styles.filtersGrid}>
          {/* Interactive Price Range */}
          <View style={styles.filterCard}>
            <Text style={styles.filterCardTitle}>Price Range</Text>
            <View style={styles.priceInputContainer}>
              <TextInput
                style={styles.priceInput}
                value={currentFilters.priceMin.toString()}
                onChangeText={(text) =>
                  updateCurrentFilter("priceMin", Number(text) || 0)
                }
                placeholder="Min Price"
                keyboardType="numeric"
              />
              <TextInput
                style={styles.priceInput}
                value={currentFilters.priceMax.toString()}
                onChangeText={(text) =>
                  updateCurrentFilter("priceMax", Number(text) || 500000)
                }
                placeholder="Max Price"
                keyboardType="numeric"
              />
            </View>
          </View>

          {/* Interactive Vehicle Type */}
          <View style={styles.filterCard}>
            <Text style={styles.filterCardTitle}>Vehicle Type</Text>
            <View style={styles.optionsContainer}>
              {["Sedan", "SUV", "Sports Car", "Truck"].map((type) => (
                <TouchableOpacity
                  key={type}
                  style={[
                    styles.optionChip,
                    currentFilters.vehicleType.includes(type) &&
                      styles.selectedOptionChip,
                  ]}
                  onPress={() => {
                    const newTypes = currentFilters.vehicleType.includes(type)
                      ? currentFilters.vehicleType.filter(
                          (t: string) => t !== type
                        )
                      : [...currentFilters.vehicleType, type];
                    updateCurrentFilter("vehicleType", newTypes);
                  }}
                >
                  <Text
                    style={[
                      styles.optionChipText,
                      currentFilters.vehicleType.includes(type) &&
                        styles.selectedOptionChipText,
                    ]}
                  >
                    {type}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Interactive Year Range */}
          <View style={styles.filterCard}>
            <Text style={styles.filterCardTitle}>Year Range</Text>
            <View style={styles.priceInputContainer}>
              <TextInput
                style={styles.priceInput}
                value={currentFilters.yearMin.toString()}
                onChangeText={(text) =>
                  updateCurrentFilter("yearMin", Number(text) || 2015)
                }
                placeholder="From Year"
                keyboardType="numeric"
              />
              <TextInput
                style={styles.priceInput}
                value={currentFilters.yearMax.toString()}
                onChangeText={(text) =>
                  updateCurrentFilter("yearMax", Number(text) || 2024)
                }
                placeholder="To Year"
                keyboardType="numeric"
              />
            </View>
          </View>

          {/* Interactive Fuel Type */}
          <View style={styles.filterCard}>
            <Text style={styles.filterCardTitle}>Fuel Type</Text>
            <View style={styles.optionsContainer}>
              {["Gasoline", "Electric", "Hybrid"].map((fuel) => (
                <TouchableOpacity
                  key={fuel}
                  style={[
                    styles.optionChip,
                    currentFilters.fuelType.includes(fuel) &&
                      styles.selectedOptionChip,
                  ]}
                  onPress={() => {
                    const newFuels = currentFilters.fuelType.includes(fuel)
                      ? currentFilters.fuelType.filter(
                          (f: string) => f !== fuel
                        )
                      : [...currentFilters.fuelType, fuel];
                    updateCurrentFilter("fuelType", newFuels);
                  }}
                >
                  <Text
                    style={[
                      styles.optionChipText,
                      currentFilters.fuelType.includes(fuel) &&
                        styles.selectedOptionChipText,
                    ]}
                  >
                    {fuel}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Apply Button */}
      <View style={styles.applyButtonContainer}>
        <TouchableOpacity style={styles.applyButton} onPress={goBackToSearch}>
          <Text style={styles.applyButtonText}>Apply Filters & Show Cars</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  // SAVED SEARCH SPECIFIC FILTER SCREENS
  const renderSavedPrimaryFilters = () => (
    <View style={styles.container}>
      <View style={styles.filterBackHeader}>
        <TouchableOpacity
          onPress={() => {
            console.log("Filters: Navigating to search");
            router.replace("/(tabs)/search");
          }}
          style={styles.filterBackButton}
        >
          <Ionicons name="arrow-back" size={24} color="#0f9336" />
          <Text style={styles.filterBackText}>Back</Text>
        </TouchableOpacity>
        <Text style={styles.specificFilterTitle}>
          Saved Search - Primary Filters
        </Text>
      </View>

      <ScrollView style={styles.scrollView}>
        <View style={styles.filtersGrid}>
          {/* Modify Existing Searches */}
          <TouchableOpacity style={styles.filterCard}>
            <Text style={styles.filterCardTitle}>Modify Search 1</Text>
            <Text style={styles.filterCardSubtext}>Sports Cars</Text>
            <Text style={styles.filterCardSubtext}>2020-2024, $50k-$100k</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.filterCard}>
            <Text style={styles.filterCardTitle}>Modify Search 2</Text>
            <Text style={styles.filterCardSubtext}>SUVs</Text>
            <Text style={styles.filterCardSubtext}>2018-2023, $30k-$80k</Text>
          </TouchableOpacity>

          {/* Quick Filters */}
          <TouchableOpacity style={styles.filterCard}>
            <Text style={styles.filterCardTitle}>Quick Filters</Text>
            <Text style={styles.filterCardOption}>Under $50k</Text>
            <Text style={styles.filterCardOption}>Luxury Cars</Text>
            <Text style={styles.filterCardOption}>Electric Only</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );

  // Main render logic
  const renderCurrentScreen = () => {
    switch (currentLevel) {
      // New Search Filters
      case "newSearchFilter":
        return renderNewSearchFilter();
      case "newPrimary":
        return renderNewPrimaryFilters();
      case "newSecondary":
        return renderNewPrimaryFilters(); // Same for now, can customize later
      case "newTertiary":
        return renderNewPrimaryFilters(); // Same for now, can customize later

      // Saved Search Filters
      case "savedSearchFilter":
        return renderSavedSearchFilter();
      case "savedPrimary":
        return renderSavedPrimaryFilters();
      case "savedSecondary":
        return renderSavedPrimaryFilters(); // Same for now, can customize later
      case "savedTertiary":
        return renderSavedPrimaryFilters(); // Same for now, can customize later

      // Original filter levels (keep for backward compatibility)
      case "searchFilter1":
        return renderNewSearchFilter();
      case "primary":
        return renderNewPrimaryFilters();
      case "secondary":
        return renderNewPrimaryFilters();
      case "tertiary":
        return renderNewPrimaryFilters();
      case "savedSearches":
      case "savedFilter1":
        return renderSavedSearchFilter();
      case "searchFilter2":
        return renderNewSearchFilter();
      case "savedFilter2":
        return renderSavedSearchFilter();
      default:
        return renderMainFilterScreen(); // Original filter editing screen
    }
  };

  return <View style={styles.container}>{renderCurrentScreen()}</View>;
}

const useStyles = createThemedStyles((theme) =>
  StyleSheet.create({
    // All the same styles as before...
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    topBar: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      backgroundColor: theme.colors.background,
      paddingHorizontal: theme.spacing.screenPadding,
      paddingTop: 50,
      paddingBottom: theme.spacing.sm,
    },
    icon: {
      width: 24,
      height: 24,
    },
    headerText: {
      ...getFontStyle("Montserrat", "500"),
      fontSize: theme.typography.fontSize.lg,
    },
    scrollView: {
      flex: 1,
    },
    contentContainer: {
      padding: theme.spacing.screenPadding,
      paddingBottom: theme.spacing.xl,
    },
    subtitle: {
      ...getFontStyle("Montserrat", "400"),
      fontSize: theme.typography.fontSize.md,
      color: theme.colors.text.secondary,
      marginBottom: theme.spacing.sm,
      textAlign: "center",
    },
    filterItem: {
      backgroundColor: theme.colors.card,
      borderRadius: theme.borderRadius.md,
      marginBottom: theme.spacing.xs,
      ...theme.shadows.sm,
    },
    activeFilterItem: {
      backgroundColor: theme.colors.background,
      borderBottomLeftRadius: 0,
      borderBottomRightRadius: 0,
      borderBottomWidth: 1,
      borderBottomColor: theme.colors.border,
      marginBottom: 0,
    },
    filterItemTouchable: {
      padding: theme.spacing.lg,
      width: "100%",
    },
    filterHeader: {
      marginBottom: theme.spacing.sm,
    },
    filterLabel: {
      ...getFontStyle("Montserrat", "600"),
      fontSize: theme.typography.fontSize.md,
      color: theme.colors.text.primary,
    },
    filterValue: {
      ...getFontStyle("Montserrat", "400"),
      fontSize: theme.typography.fontSize.md,
      color: theme.colors.text.secondary,
    },
    footer: {
      padding: theme.spacing.lg,
      paddingTop: theme.spacing.md,
      backgroundColor: theme.colors.background,
      borderTopWidth: 1,
      borderTopColor: theme.colors.border,
    },
    matchCount: {
      ...getFontStyle("Montserrat", "400"),
      textAlign: "center",
      fontSize: theme.typography.fontSize.md,
      color: theme.colors.text.primary,
      marginBottom: theme.spacing.lg,
    },
    showCarsButton: {
      backgroundColor: theme.colors.primary,
      paddingVertical: Platform.OS === "android" ? 10 : 15,
      borderRadius: theme.borderRadius.md,
      alignItems: "center",
    },
    showCarsButtonText: {
      color: theme.colors.text.inverse,
      fontSize: theme.typography.fontSize.md,
      ...getFontStyle("Montserrat", "700"),
      textTransform: "uppercase",
    },
    dropdownEditor: {
      backgroundColor: theme.colors.card,
      borderBottomLeftRadius: theme.borderRadius.md,
      borderBottomRightRadius: theme.borderRadius.md,
      padding: theme.spacing.lg,
      marginBottom: theme.spacing.xs,
      ...theme.shadows.sm,
      borderTopWidth: 0,
      paddingBottom: theme.spacing.xs,
    },
    optionsScrollView: {
      maxHeight: 200,
    },
    optionButton: {
      padding: theme.spacing.md,
      borderRadius: theme.borderRadius.md,
      marginBottom: theme.spacing.sm,
      backgroundColor: theme.colors.background,
    },
    selectedOption: {
      backgroundColor: theme.colors.primary,
    },
    optionText: {
      ...getFontStyle("Montserrat", "400"),
      fontSize: theme.typography.fontSize.md,
    },
    selectedOptionText: {
      ...getFontStyle("Montserrat", "600"),
      color: theme.colors.text.inverse,
    },
    colorGridContainer: {
      flexDirection: "row",
      flexWrap: "wrap",
      justifyContent: "space-between",
    },
    colorGridItem: {
      width: "23%",
      height: 40,
      aspectRatio: 1,
      marginBottom: theme.spacing.sm,
      borderRadius: theme.borderRadius.md,
      justifyContent: "center",
      alignItems: "center",
      borderWidth: 1,
      borderColor: theme.colors.border,
    },
    selectedColorOption: {
      borderWidth: 2,
      borderColor: theme.colors.primary,
    },
    checkmark: {
      backgroundColor: "rgba(255,255,255,0.8)",
      width: 24,
      height: 24,
      borderRadius: theme.borderRadius.md,
      justifyContent: "center",
      alignItems: "center",
    },
    checkmarkText: {
      ...getFontStyle("Montserrat", "600"),
      color: theme.colors.primary,
    },
    priceInputRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    navigationHeaderContainer: {
      alignItems: "center",
      paddingVertical: theme.spacing.lg,
      paddingTop: 50,
      backgroundColor: "#f5f5f5",
    },
    filterHeaderRow: {
      width: "100%",
      paddingHorizontal: theme.spacing.screenPadding,
      marginBottom: theme.spacing.md,
    },
    backToSearchButton: {
      flexDirection: "row",
      alignItems: "center",
    },
    backToSearchText: {
      marginLeft: theme.spacing.sm,
      fontSize: theme.typography.fontSize.md,
      color: "#0f9336",
      ...getFontStyle("Montserrat", "500"),
    },
    titleCard: {
      backgroundColor: theme.colors.card,
      borderRadius: theme.borderRadius.md,
      paddingVertical: theme.spacing.lg,
      paddingHorizontal: theme.spacing.xl,
      marginBottom: theme.spacing.lg,
      borderWidth: 1,
      borderColor: theme.colors.border,
      minWidth: 200,
      alignItems: "center",
    },
    navigationHeaderText: {
      ...getFontStyle("Montserrat", "600"),
      fontSize: theme.typography.fontSize.lg,
      textAlign: "center",
      color: theme.colors.text.primary,
    },
    backHomeContainer: {
      flexDirection: "row",
      gap: theme.spacing.xl,
    },
    backHomeItem: {
      alignItems: "center",
    },
    backArrow: {
      width: 0,
      height: 0,
      borderTopWidth: 8,
      borderBottomWidth: 8,
      borderRightWidth: 12,
      borderTopColor: "transparent",
      borderBottomColor: "transparent",
      borderRightColor: "#ef4444",
      marginBottom: 4,
    },

    levelContainer: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      paddingHorizontal: theme.spacing.screenPadding,
      gap: theme.spacing.xl,
      backgroundColor: "#f5f5f5",
    },
    levelCard: {
      backgroundColor: theme.colors.card,
      borderRadius: theme.borderRadius.md,
      paddingVertical: theme.spacing.xl,
      paddingHorizontal: theme.spacing.lg,
      width: "80%",
      maxWidth: 300,
      alignItems: "center",
      ...theme.shadows.sm,
      borderWidth: 1,
      borderColor: theme.colors.border,
    },
    levelCardText: {
      fontSize: theme.typography.fontSize.lg,
      ...getFontStyle("Montserrat", "700"),
      color: theme.colors.text.primary,
      textTransform: "uppercase",
    },
    applyButtonContainer: {
      padding: theme.spacing.lg,
      backgroundColor: "#f5f5f5",
    },
    applyButton: {
      backgroundColor: "#0f9336",
      paddingVertical: theme.spacing.md,
      borderRadius: theme.borderRadius.md,
      alignItems: "center",
      justifyContent: "center",
      minHeight: 48,
    },
    applyButtonText: {
      color: "white",
      fontSize: theme.typography.fontSize.md,
      ...getFontStyle("Montserrat", "700"),
      textTransform: "uppercase",
    },
    filterBackHeader: {
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: theme.spacing.screenPadding,
      paddingVertical: theme.spacing.md,
      paddingTop: 50,
      backgroundColor: theme.colors.background,
      borderBottomWidth: 1,
      borderBottomColor: theme.colors.border,
    },
    filterBackButton: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      marginRight: theme.spacing.md,
      minHeight: 44,
    },
    filterBackText: {
      marginLeft: theme.spacing.sm,
      fontSize: theme.typography.fontSize.md,
      color: "#0f9336",
      ...getFontStyle("Montserrat", "700"),
      textTransform: "uppercase",
    },
    specificFilterTitle: {
      fontSize: theme.typography.fontSize.lg,
      ...getFontStyle("Montserrat", "600"),
      color: theme.colors.text.primary,
    },
    filtersGrid: {
      padding: theme.spacing.lg,
      gap: theme.spacing.lg,
      backgroundColor: "#f5f5f5",
    },
    filterCard: {
      backgroundColor: theme.colors.card,
      borderRadius: theme.borderRadius.md,
      padding: theme.spacing.lg,
      alignItems: "center",
      ...theme.shadows.sm,
      borderWidth: 1,
      borderColor: theme.colors.border,
      minHeight: 120,
      justifyContent: "center",
    },
    filterCardTitle: {
      fontSize: theme.typography.fontSize.md,
      ...getFontStyle("Montserrat", "600"),
      color: theme.colors.text.primary,
      textAlign: "center",
      marginBottom: theme.spacing.sm,
    },
    filterCardOption: {
      fontSize: theme.typography.fontSize.sm,
      ...getFontStyle("Montserrat", "400"),
      color: theme.colors.text.secondary,
      textAlign: "center",
      marginBottom: 2,
    },
    filterCardSubtext: {
      fontSize: theme.typography.fontSize.sm,
      ...getFontStyle("Montserrat", "400"),
      color: theme.colors.text.secondary,
      textAlign: "center",
      marginBottom: 4,
    },
    savedSearchContainer: {
      paddingHorizontal: theme.spacing.screenPadding,
      gap: theme.spacing.md,
      backgroundColor: "#f5f5f5",
    },
    savedSearchCard: {
      backgroundColor: theme.colors.card,
      borderRadius: theme.borderRadius.md,
      padding: theme.spacing.lg,
      alignItems: "center",
      ...theme.shadows.sm,
      borderWidth: 1,
      borderColor: theme.colors.border,
    },
    savedSearchTitle: {
      fontSize: theme.typography.fontSize.md,
      ...getFontStyle("Montserrat", "600"),
      color: theme.colors.text.primary,
      marginBottom: theme.spacing.sm,
      textAlign: "center",
    },
    savedSearchOption: {
      fontSize: theme.typography.fontSize.sm,
      ...getFontStyle("Montserrat", "400"),
      color: theme.colors.text.secondary,
      textAlign: "center",
      marginBottom: 2,
    },
    optionsContainer: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: theme.spacing.sm,
      marginTop: theme.spacing.sm,
    },
    optionChip: {
      paddingHorizontal: theme.spacing.md,
      paddingVertical: theme.spacing.sm,
      borderRadius: theme.borderRadius.md,
      borderWidth: 1,
      borderColor: theme.colors.border,
      backgroundColor: theme.colors.background,
    },
    selectedOptionChip: {
      backgroundColor: "#0f9336",
      borderColor: "#0f9336",
    },
    optionChipText: {
      fontSize: theme.typography.fontSize.sm,
      ...getFontStyle("Montserrat", "500"),
      color: theme.colors.text.primary,
    },
    selectedOptionChipText: {
      color: "white",
    },
    priceInputContainer: {
      flexDirection: "row",
      gap: theme.spacing.sm,
      marginTop: theme.spacing.sm,
    },
    priceInput: {
      flex: 1,
      borderWidth: 1,
      borderColor: theme.colors.border,
      borderRadius: theme.borderRadius.md,
      paddingHorizontal: theme.spacing.md,
      paddingVertical: theme.spacing.sm,
      fontSize: theme.typography.fontSize.sm,
      ...getFontStyle("Montserrat", "400"),
    },
    // Add these new styles after the existing savedSearchContainer styles
    topSavedSearchContainer: {
      paddingHorizontal: theme.spacing.screenPadding,
      paddingVertical: theme.spacing.lg,
      backgroundColor: "#f5f5f5",
    },
    savedSearchRow: {
      flexDirection: "row",
      gap: theme.spacing.md,
      justifyContent: "space-between",
    },
    topSavedSearchCard: {
      flex: 1,
      backgroundColor: theme.colors.card,
      borderRadius: theme.borderRadius.md,
      padding: theme.spacing.lg,
      alignItems: "center",
      ...theme.shadows.sm,
      borderWidth: 1,
      borderColor: theme.colors.border,
      minHeight: 120,
      justifyContent: "center",
    },
    topSavedSearchTitle: {
      fontSize: theme.typography.fontSize.md,
      ...getFontStyle("Montserrat", "600"),
      color: theme.colors.text.primary,
      marginBottom: theme.spacing.md,
      textAlign: "center",
    },
    topSavedSearchDetail: {
      fontSize: theme.typography.fontSize.sm,
      ...getFontStyle("Montserrat", "400"),
      color: theme.colors.text.secondary,
      textAlign: "center",
      marginBottom: 4,
    },
  })
);
