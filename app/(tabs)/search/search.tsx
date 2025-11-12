"use client";

import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect } from "@react-navigation/native";
import { useRouter } from "expo-router";
import { useCallback, useState } from "react";
import {
  FlatList,
  Image,
  Modal,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  type ViewStyle,
} from "react-native";

import { getFontStyle } from "@/utils/fontHelper";
import { cars } from "../../../constants/cars";
import { createThemedStyles, useTheme } from "../../../hooks/useTheme";
import BackButton from "../../components/BackButton";

type NavigationMode = "main" | "flow";

interface FilterState {
  priceMin?: number;
  priceMax?: number;
  vehicleType?: string[];
  manufacturer?: string[];
  yearMin?: number;
  yearMax?: number;
  fuelType?: string[];
}

// Create a simple global state for filters
let globalFilters: FilterState = {};
let globalHasActiveFilters = false;

export default function Search() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("saved");
  const [navigationMode, setNavigationMode] = useState<NavigationMode>("main");
  const [isSearchModalVisible, setIsSearchModalVisible] = useState(false);
  const [modalSearchQuery, setModalSearchQuery] = useState("");
  const { theme } = useTheme();
  const styles = useStyles();

  // Add these state variables after the existing ones
  const [appliedFilters, setAppliedFilters] = useState<FilterState>({});
  const [hasActiveFilters, setHasActiveFilters] = useState(false);

  // Use focus effect to check for filter updates when returning to this screen
  useFocusEffect(
    useCallback(() => {
      // Check if filters were updated
      if (globalHasActiveFilters) {
        setAppliedFilters(globalFilters);
        setHasActiveFilters(true);
      }
    }, [])
  );

  // Update the filteredCars logic to use appliedFilters
  const filteredCars = cars.filter((car) => {
    // First apply search query filter
    const matchesSearch =
      car.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      car.manufacturer.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;

    // If no active filters, show all cars that match search
    if (!hasActiveFilters) return true;

    // Apply filters
    if (appliedFilters.priceMin && car.price < appliedFilters.priceMin)
      return false;
    if (appliedFilters.priceMax && car.price > appliedFilters.priceMax)
      return false;
    if (
      appliedFilters.vehicleType &&
      appliedFilters.vehicleType.length > 0 &&
      !appliedFilters.vehicleType.includes(car.category)
    )
      return false;
    if (
      appliedFilters.manufacturer &&
      appliedFilters.manufacturer.length > 0 &&
      !appliedFilters.manufacturer.includes(car.manufacturer)
    )
      return false;

    return true;
  });

  const modalFilteredCars = cars.filter(
    (car) =>
      car.name.toLowerCase().includes(modalSearchQuery.toLowerCase()) ||
      car.manufacturer.toLowerCase().includes(modalSearchQuery.toLowerCase())
  );

  // Navigate to different filter levels based on search type
  const navigateToNewSearch = () => {
    router.push("/filters?level=newSearchFilter");
  };

  const navigateToSavedSearches = () => {
    router.push("/filters?level=savedSearchFilter");
  };

  const toggleNavigationMode = () => {
    setNavigationMode(navigationMode === "main" ? "flow" : "main");
  };

  const openSearchModal = () => {
    setIsSearchModalVisible(true);
    setModalSearchQuery("");
  };

  const closeSearchModal = () => {
    setIsSearchModalVisible(false);
    setModalSearchQuery("");
  };

  // Open filter based on active tab
  const openFilterModal = () => {
    if (activeTab === "new") {
      router.push({
        pathname: "/(tabs)/search/filter",
        params: { tab: "new" },
      });
    } else {
      // For saved searches, use the original navigation
      router.push("/filters?level=savedSearchFilter");
    }
  };

  const handleCarSelect = (car: any) => {
    // You can pass car data to the details screen
    closeSearchModal();
    router.push("/carDetails");
  };

  // Render car card for modal
  const renderModalCarCard = ({ item }: { item: any }) => (
    <TouchableOpacity
      style={styles.modalCard}
      onPress={() => handleCarSelect(item)}
    >
      <View style={styles.modalCardContent}>
        <View style={styles.modalDetails}>
          <Text style={styles.modalCarName}>{item.name}</Text>
          <Text style={styles.modalCarInfo}>Made: {item.manufacturer}</Text>
          <Text style={styles.modalCarPrice}>$220,000</Text>
        </View>
        <Image
          source={require("../../../assets/images/porshe.png")}
          style={styles.modalImage}
        />
      </View>
    </TouchableOpacity>
  );

  // Search Modal Component
  const renderSearchModal = () => (
    <Modal
      visible={isSearchModalVisible}
      animationType="slide"
      presentationStyle="pageSheet"
    >
      <View style={styles.modalContainer}>
        {/* Modal Header */}
        <View style={styles.modalHeader}>
          <View style={styles.modalTopRow}>
            <TouchableOpacity
              onPress={closeSearchModal}
              style={styles.modalCloseButton}
            >
              <Ionicons
                name="close"
                size={24}
                color={theme.colors.text.primary}
              />
            </TouchableOpacity>
            <Text style={styles.modalTitle}>Search Cars</Text>
            <View style={styles.modalPlaceholder} />
          </View>

          {/* Modal Search Bar */}
          <View style={styles.modalSearchContainer}>
            <Ionicons
              name="search-outline"
              size={20}
              color={theme.colors.text.light}
            />
            <TextInput
              placeholder="Search for cars..."
              style={styles.modalSearchInput}
              value={modalSearchQuery}
              onChangeText={setModalSearchQuery}
              placeholderTextColor={theme.colors.text.light}
              autoFocus={true}
            />
            {modalSearchQuery.length > 0 && (
              <TouchableOpacity onPress={() => setModalSearchQuery("")}>
                <Ionicons
                  name="close-circle"
                  size={20}
                  color={theme.colors.text.light}
                />
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Modal Content */}
        <View style={styles.modalContent}>
          {modalSearchQuery.length === 0 ? (
            <View style={styles.modalEmptyState}>
              <Ionicons
                name="search-outline"
                size={64}
                color={theme.colors.text.light}
              />
              <Text style={styles.modalEmptyText}>
                Start typing to search for cars
              </Text>
              <Text style={styles.modalEmptySubtext}>
                Search by car name or manufacturer
              </Text>
            </View>
          ) : modalFilteredCars.length === 0 ? (
            <View style={styles.modalEmptyState}>
              <Ionicons
                name="car-outline"
                size={64}
                color={theme.colors.text.light}
              />
              <Text style={styles.modalEmptyText}>No cars found</Text>
              <Text style={styles.modalEmptySubtext}>
                Try searching with different keywords
              </Text>
            </View>
          ) : (
            <FlatList
              data={modalFilteredCars}
              renderItem={renderModalCarCard}
              keyExtractor={(item) => item.id.toString()}
              contentContainerStyle={styles.modalListContent}
              showsVerticalScrollIndicator={false}
            />
          )}
        </View>
      </View>
    </Modal>
  );

  // Add a clear filters function
  const clearFilters = () => {
    setAppliedFilters({});
    setHasActiveFilters(false);
    globalFilters = {};
    globalHasActiveFilters = false;
    // Force re-render to update the UI
    setSearchQuery("");
  };

  // Render the original main search interface
  const renderMainSearch = () => (
    <>
      {/* Navigation Buttons at top */}
      {/* <View style={styles.bottomNavigation}>
        <TouchableOpacity
          style={[
            styles.bottomNavButton,
            activeTab === "new" && styles.activeTab,
          ]}
          onPress={() => setActiveTab("new")}
        >
          <Text
            style={[
              styles.bottomNavText,
              activeTab === "new" && styles.activeTabText,
            ]}
          >
            New Searches
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.bottomNavButton,
            activeTab === "saved" && styles.activeTab,
          ]}
          onPress={() => setActiveTab("saved")}
        >
          <Text
            style={[
              styles.bottomNavText,
              activeTab === "saved" && styles.activeTabText,
            ]}
          >
            Saved Searches
          </Text>
        </TouchableOpacity>
      </View> */}
      {/* Fixed header section */}
      <View style={styles.headerContainer}>
        <View style={styles.topContainer}>
          <View>
            <Text style={styles.headerText}>Hey John!</Text>
          </View>

          {/* <TouchableOpacity
            onPress={() => router.push("/deals")}
            style={styles.dealsButton}
          >
            <Ionicons name="car" size={20} color="white" />
            <Text style={styles.dealsButtonText}>Deals</Text>
          </TouchableOpacity> */}
        </View>

        {/* Search Container - Now opens modal */}
        <View style={styles.searchContainer}>
          <Ionicons
            name="search-outline"
            size={20}
            color={theme.colors.text.light}
          />
          <Text style={styles.searchPlaceholder}>Search...</Text>
          <TouchableOpacity onPress={openFilterModal}>
            <Ionicons
              name="filter-outline"
              size={20}
              color={hasActiveFilters ? "#FF6B35" : "#2C4EEE"}
            />
          </TouchableOpacity>
          {hasActiveFilters && (
            <TouchableOpacity
              onPress={clearFilters}
              style={styles.clearFiltersButton}
            >
              <Text style={styles.clearFiltersText}>Clear</Text>
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[styles.tab, activeTab === "saved" && styles.activeTab]}
            onPress={() => setActiveTab("saved")}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === "saved" && styles.activeTabText,
              ]}
            >
              Saved Searches
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === "new" && styles.activeTab]}
            onPress={() => setActiveTab("new")}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === "new" && styles.activeTabText,
              ]}
            >
              New Searches
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Scrollable content - Car Listings */}
      <FlatList
        data={filteredCars}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card as ViewStyle}
            onPress={() => router.push("/carDetails")}
          >
            <View style={styles.details}>
              <Text style={styles.carName}>{item.name}</Text>
              <Text style={styles.carInfo}>Made: {item.manufacturer}</Text>
            </View>

            <View style={styles.priceCont}>
              <Text style={styles.carName}>$220,000</Text>
            </View>
            <Image
              source={require("../../../assets/images/porshe.png")}
              style={styles.image}
            />
          </TouchableOpacity>
        )}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
      />

      {/* Navigation Buttons at bottom */}
      {/* Removed duplicate bottom navigation buttons */}
    </>
  );

  // Render the navigation flow interface
  const renderNavigationFlow = () => (
    <View style={styles.navigationFlowContainer}>
      {/* Header with back button to return to main search */}
      <View style={styles.navigationHeader}>
        <TouchableOpacity
          onPress={toggleNavigationMode}
          style={styles.backToSearchButton}
        >
          <Ionicons name="arrow-back" size={24} color={theme.colors.primary} />
          <Text style={styles.backToSearchText}>Back to Search</Text>
        </TouchableOpacity>
      </View>

      {/* Main Search Card with Back/Home */}
      <View style={styles.searchFlowHeader}>
        <View style={styles.searchCard}>
          <Text style={styles.searchCardText}>Search</Text>
        </View>
        <View style={styles.backHomeContainer}>
          <View style={styles.backHomeItem}>
            <View style={styles.backArrow} />
            <Text style={styles.backHomeText}>Back</Text>
          </View>
          <View style={styles.backHomeItem}>
            <View style={styles.homeIcon} />
            <Text style={styles.backHomeText}>Home</Text>
          </View>
        </View>
      </View>

      {/* Main Navigation Buttons */}
      <View style={styles.mainNavigation}>
        <TouchableOpacity
          style={styles.mainNavCard}
          onPress={navigateToNewSearch}
        >
          <Text style={styles.mainNavText}>New Search</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.mainNavCard}
          onPress={navigateToSavedSearches}
        >
          <Text style={styles.mainNavText}>Saved Searches</Text>
        </TouchableOpacity>
      </View>

      {/* Secondary level buttons */}
      <View style={styles.secondaryNavigation}>
        <TouchableOpacity
          style={styles.secondaryNavCard}
          onPress={() => router.push("/filters?level=searchFilter1")}
        >
          <Text style={styles.secondaryNavText}>Search Filter 1</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryNavCard}
          onPress={() => router.push("/filters?level=searchFilter2")}
        >
          <Text style={styles.secondaryNavText}>Search Filter 2</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryNavCard}
          onPress={() => router.push("/filters?level=savedFilter1")}
        >
          <Text style={styles.secondaryNavText}>Saved Searches Filter 1</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryNavCard}
          onPress={() => router.push("/filters?level=savedFilter2")}
        >
          <Text style={styles.secondaryNavText}>Saved Searches Filter 2</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Back Button */}
      <BackButton
        text="Back"
        position="bottom-left"
        onPress={() => {
          console.log("Search: Navigating to carsearch");
          router.replace("/carsearch");
        }}
      />

      {navigationMode === "main" ? renderMainSearch() : renderNavigationFlow()}
      {renderSearchModal()}
    </View>
  );
}

// Export functions to update global filters
export const updateGlobalFilters = (filters: FilterState) => {
  globalFilters = filters;
  globalHasActiveFilters = true;
};

export const clearGlobalFilters = () => {
  globalFilters = {};
  globalHasActiveFilters = false;
};

const useStyles = createThemedStyles((theme) => {
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },

    // Original search interface styles
    headerContainer: {
      paddingHorizontal: theme.spacing.screenPadding,
      paddingTop: 50,
      backgroundColor: theme.colors.background,
    },
    topContainer: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: theme.spacing.md,
    },
    headerText: {
      fontSize: theme.typography.fontSize.xl,
      ...getFontStyle("Montserrat", "600"),
    },
    dealsButton: {
      backgroundColor: theme.colors.primary,
      paddingVertical: theme.spacing.sm,
      paddingHorizontal: theme.spacing.md,
      borderRadius: theme.borderRadius.md,
      flexDirection: "row",
      alignItems: "center",
    },
    dealsButtonText: {
      fontSize: theme.typography.fontSize.md,
      color: "white",
      ...getFontStyle("Montserrat", "700"),
      marginLeft: theme.spacing.sm,
      textTransform: "uppercase",
    },
    searchContainer: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: theme.colors.card,
      borderRadius: theme.borderRadius.md,
      paddingHorizontal: theme.spacing.md,
      paddingVertical: Platform.OS === "android" ? 12 : theme.spacing.sm,
      marginBottom: theme.spacing.md,
      shadowColor: theme.shadows.sm.shadowColor,
      shadowOffset: theme.shadows.sm.shadowOffset,
      shadowOpacity: theme.shadows.sm.shadowOpacity,
      shadowRadius: theme.shadows.sm.shadowRadius,
    },
    searchPlaceholder: {
      flex: 1,
      marginLeft: theme.spacing.sm,
      fontSize: theme.typography.fontSize.md,
      color: theme.colors.text.light,
      ...getFontStyle("Montserrat", "400"),
    },
    tabContainer: {
      flexDirection: "row",
      marginBottom: theme.spacing.md,
      borderBottomWidth: 1,
      borderBottomColor: theme.colors.border,
    },
    tab: {
      flex: 1,
      paddingVertical: theme.spacing.sm,
      alignItems: "center",
    },
    activeTab: {
      borderBottomWidth: 2,
      borderBottomColor: theme.colors.primary,
    },
    tabText: {
      fontSize: theme.typography.fontSize.md,
      color: theme.colors.text.secondary,
      ...getFontStyle("Montserrat", "400"),
    },
    activeTabText: {
      color: theme.colors.primary,
      ...getFontStyle("Montserrat", "600"),
    },
    card: {
      flexDirection: "row",
      backgroundColor: theme.colors.card,
      borderRadius: theme.borderRadius.md,
      padding: theme.spacing.xs,
      marginBottom: theme.spacing.sm,
      alignItems: "center",
      width: "100%" as const,
      position: "relative",
      height: 110,
      shadowColor: theme.shadows.sm.shadowColor,
      shadowOffset: theme.shadows.sm.shadowOffset,
      shadowOpacity: theme.shadows.sm.shadowOpacity,
      shadowRadius: theme.shadows.sm.shadowRadius,
      elevation: theme.shadows.sm.elevation,
    },
    image: {
      position: "absolute",
      bottom: 5,
      right: 10,
      width: 150,
      height: 80,
    },
    details: {
      flex: 1,
      justifyContent: "space-between",
      top: theme.spacing.md,
      left: theme.spacing.md,
      position: "absolute",
    },
    priceCont: {
      flex: 1,
      bottom: theme.spacing.md,
      left: theme.spacing.md,
      position: "absolute",
    },
    carName: {
      fontSize: theme.typography.fontSize.lg,
      ...getFontStyle("Montserrat", "500"),
      color: theme.colors.text.primary,
    },
    carInfo: {
      fontSize: theme.typography.fontSize.sm,
      color: theme.colors.text.secondary,
      ...getFontStyle("Montserrat", "400"),
    },
    listContent: {
      paddingHorizontal: theme.spacing.screenPadding,
      paddingBottom: 100, // Add space for bottom navigation
    },

    // Modal styles
    modalContainer: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    modalHeader: {
      backgroundColor: theme.colors.background,
      paddingTop: Platform.OS === "ios" ? 50 : 30,
      paddingHorizontal: theme.spacing.screenPadding,
      paddingBottom: theme.spacing.md,
      borderBottomWidth: 1,
      borderBottomColor: theme.colors.border,
    },
    modalTopRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: theme.spacing.md,
    },
    modalCloseButton: {
      padding: 4,
    },
    modalTitle: {
      fontSize: theme.typography.fontSize.lg,
      ...getFontStyle("Montserrat", "600"),
      color: theme.colors.text.primary,
    },
    modalPlaceholder: {
      width: 32, // Same width as close button
    },
    modalSearchContainer: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: theme.colors.card,
      borderRadius: theme.borderRadius.md,
      paddingHorizontal: theme.spacing.md,
      paddingVertical: Platform.OS === "android" ? 8 : theme.spacing.sm,
      shadowColor: theme.shadows.sm.shadowColor,
      shadowOffset: theme.shadows.sm.shadowOffset,
      shadowOpacity: theme.shadows.sm.shadowOpacity,
      shadowRadius: theme.shadows.sm.shadowRadius,
    },
    modalSearchInput: {
      flex: 1,
      marginLeft: theme.spacing.sm,
      fontSize: theme.typography.fontSize.md,
      color: theme.colors.text.primary,
      ...getFontStyle("Montserrat", "400"),
    },
    modalContent: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    modalEmptyState: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      paddingHorizontal: theme.spacing.screenPadding,
    },
    modalEmptyText: {
      fontSize: theme.typography.fontSize.lg,
      ...getFontStyle("Montserrat", "600"),
      color: theme.colors.text.primary,
      marginTop: theme.spacing.lg,
      textAlign: "center",
    },
    modalEmptySubtext: {
      fontSize: theme.typography.fontSize.md,
      ...getFontStyle("Montserrat", "400"),
      color: theme.colors.text.secondary,
      marginTop: theme.spacing.sm,
      textAlign: "center",
    },
    modalListContent: {
      paddingHorizontal: theme.spacing.screenPadding,
      paddingTop: theme.spacing.md,
      paddingBottom: theme.spacing.xl,
    },
    modalCard: {
      backgroundColor: theme.colors.card,
      borderRadius: theme.borderRadius.md,
      marginBottom: theme.spacing.md,
      shadowColor: theme.shadows.sm.shadowColor,
      shadowOffset: theme.shadows.sm.shadowOffset,
      shadowOpacity: theme.shadows.sm.shadowOpacity,
      shadowRadius: theme.shadows.sm.shadowRadius,
      elevation: theme.shadows.sm.elevation,
    },
    modalCardContent: {
      flexDirection: "row",
      padding: theme.spacing.md,
      alignItems: "center",
    },
    modalDetails: {
      flex: 1,
    },
    modalCarName: {
      fontSize: theme.typography.fontSize.lg,
      ...getFontStyle("Montserrat", "600"),
      color: theme.colors.text.primary,
      marginBottom: 4,
    },
    modalCarInfo: {
      fontSize: theme.typography.fontSize.sm,
      color: theme.colors.text.secondary,
      ...getFontStyle("Montserrat", "400"),
      marginBottom: 4,
    },
    modalCarPrice: {
      fontSize: theme.typography.fontSize.md,
      ...getFontStyle("Montserrat", "600"),
      color: theme.colors.primary,
    },
    modalImage: {
      width: 100,
      height: 60,
      borderRadius: theme.borderRadius.sm,
    },

    // Navigation flow styles
    navigationFlowContainer: {
      flex: 1,
      backgroundColor: "#f5f5f5",
      paddingTop: 50,
    },
    navigationHeader: {
      paddingHorizontal: theme.spacing.screenPadding,
      paddingBottom: theme.spacing.md,
      backgroundColor: theme.colors.background,
    },
    backToSearchButton: {
      flexDirection: "row",
      alignItems: "center",
      paddingVertical: theme.spacing.sm,
    },
    backToSearchText: {
      marginLeft: theme.spacing.sm,
      fontSize: theme.typography.fontSize.md,
      color: theme.colors.primary,
      ...getFontStyle("Montserrat", "500"),
    },
    searchFlowHeader: {
      alignItems: "center",
      paddingVertical: theme.spacing.lg,
    },
    searchCard: {
      backgroundColor: theme.colors.card,
      borderRadius: theme.borderRadius.md,
      paddingVertical: theme.spacing.lg,
      paddingHorizontal: theme.spacing.xl,
      marginBottom: theme.spacing.lg,
      borderWidth: 1,
      borderColor: theme.colors.border,
      minWidth: 200,
      alignItems: "center",
      ...theme.shadows.sm,
    },
    searchCardText: {
      fontSize: theme.typography.fontSize.lg,
      ...getFontStyle("Montserrat", "600"),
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
    homeIcon: {
      width: 20,
      height: 16,
      backgroundColor: "#3b82f6",
      marginBottom: 4,
    },
    backHomeText: {
      fontSize: theme.typography.fontSize.sm,
      ...getFontStyle("Montserrat", "500"),
      color: theme.colors.text.secondary,
    },
    mainNavigation: {
      flexDirection: "row",
      justifyContent: "center",
      gap: theme.spacing.xl,
      paddingHorizontal: theme.spacing.screenPadding,
      marginBottom: theme.spacing.xl,
    },
    mainNavCard: {
      backgroundColor: theme.colors.card,
      borderRadius: theme.borderRadius.md,
      paddingVertical: theme.spacing.xl,
      paddingHorizontal: theme.spacing.lg,
      minWidth: 150,
      alignItems: "center",
      borderWidth: 1,
      borderColor: theme.colors.border,
      ...theme.shadows.sm,
    },
    mainNavText: {
      fontSize: theme.typography.fontSize.md,
      ...getFontStyle("Montserrat", "600"),
      color: theme.colors.text.primary,
    },
    secondaryNavigation: {
      flexDirection: "row",
      flexWrap: "wrap",
      justifyContent: "center",
      gap: theme.spacing.lg,
      paddingHorizontal: theme.spacing.screenPadding,
    },
    secondaryNavCard: {
      backgroundColor: theme.colors.card,
      borderRadius: theme.borderRadius.md,
      paddingVertical: theme.spacing.lg,
      paddingHorizontal: theme.spacing.md,
      minWidth: 140,
      maxWidth: 160,
      alignItems: "center",
      borderWidth: 1,
      borderColor: theme.colors.border,
      ...theme.shadows.sm,
    },
    secondaryNavText: {
      fontSize: theme.typography.fontSize.sm,
      ...getFontStyle("Montserrat", "500"),
      color: theme.colors.text.primary,
      textAlign: "center",
    },
    clearFiltersButton: {
      marginLeft: theme.spacing.sm,
      paddingHorizontal: theme.spacing.sm,
      paddingVertical: 2,
      backgroundColor: "#FF6B35",
      borderRadius: 4,
    },
    clearFiltersText: {
      color: "white",
      fontSize: 10,
      ...getFontStyle("Montserrat", "700"),
      textTransform: "uppercase",
    },
  });

  return styles;
});
