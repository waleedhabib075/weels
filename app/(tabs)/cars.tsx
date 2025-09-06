import { createThemedStyles, useTheme } from "@/hooks/useTheme";
import { Car as CarType, getCars } from "@/utils/carStorage";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect, useRouter } from "expo-router";
import React, { useCallback, useEffect, useState } from "react";
import {
  Dimensions,
  Platform,
  RefreshControl,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import BackButton from "../components/BackButton";
import CustomBottomNavigation from "../components/customBottomNavigation";
import CustomButton from "../components/custombutton";

const { width, height } = Dimensions.get("window");

type Car = CarType;

export default function MyCars() {
  const router = useRouter();
  const { theme } = useTheme();
  const styles = useStyles();
  const [cars, setCars] = useState<Car[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadCars = useCallback(async () => {
    try {
      setRefreshing(true);
      const savedCars = await getCars();
      console.log("Loaded cars:", savedCars); // Debug log
      setCars(savedCars);
    } catch (error) {
      console.error("Error loading cars:", error);
    } finally {
      setRefreshing(false);
      setIsLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadCars();
    }, [loadCars])
  );

  useEffect(() => {
    loadCars();
  }, [loadCars]);

  const handleAddNewCar = () => {
    router.push("/newcars");
  };

  const handleCarPress = (car: Car) => {
    router.push({
      pathname: "/savedCarDetails",
      params: { carId: car.id },
    });
  };

  const handleRepairPress = (car: Car) => {
    router.push({
      pathname: "/repair",
      params: {
        carId: car.id,
        carName: `${car.year} ${car.make} ${car.model}`,
      },
    });
  };

  const renderCarSlide = (car: Car, index: number) => {
    console.log("Rendering car:", car); // Debug log for each car
    console.log("Car properties:", {
      id: car.id,
      make: car.make,
      model: car.model,
      year: car.year,
      vin: car.vin,
    });

    // Display car info - try to show make, model, year if available
    let carDisplayText = "";

    if (car.make && car.model && car.year) {
      carDisplayText = `${car.year} ${car.make} ${car.model}`;
    } else if (car.make && car.model) {
      carDisplayText = `${car.make} ${car.model}`;
    } else if (car.make && car.year) {
      carDisplayText = `${car.year} ${car.make}`;
    } else if (car.make) {
      carDisplayText = car.make;
    } else if (car.vin) {
      carDisplayText = `VIN: ${car.vin}`;
    } else {
      carDisplayText = "Car Details";
    }

    return (
      <TouchableOpacity
        key={car.id}
        style={styles.carSlide}
        onPress={() => handleCarPress(car)}
        activeOpacity={0.9}
      >
        <View style={styles.carTextContainer}>
          <View style={styles.carInfoRow}>
            <Text style={styles.carText} numberOfLines={2} ellipsizeMode="tail">
              {carDisplayText}
            </Text>
            <TouchableOpacity
              style={styles.repairButton}
              onPress={() => handleRepairPress(car)}
            >
              <Ionicons name="build" size={18} color="#fff" />
              <Text style={styles.repairButtonText}>Repair</Text>
            </TouchableOpacity>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Ionicons name="car-outline" size={48} color="#2C4EEE" />
          <Text style={styles.loadingText}>Loading your cars...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.pageTitle}>MY CARS</Text>
      </View>

      {/* Content */}
      <View style={styles.content}>
        {cars.length === 0 ? (
          <View style={styles.emptyState}>
            <View style={styles.emptyStateContent}>
              <View style={styles.emptyStateIcon}>
                <Ionicons name="car-outline" size={80} color="#2C4EEE" />
              </View>
              <Text style={styles.emptyStateTitle}>No cars added yet</Text>
              <Text style={styles.emptyStateDescription}>
                Click on the Repair button to see recommended and past repairs
              </Text>
            </View>
            <CustomButton
              title="Add Car"
              onPress={handleAddNewCar}
              icon="add"
              style={{ width: "60%", alignSelf: "center", minHeight: 50 }}
            />
          </View>
        ) : (
          <>
            <View style={styles.carsHeader}>
              <Text style={styles.carsTitle}>Tracking Repairs</Text>
              <Text style={styles.carsInstruction}>
                Click on the Repair button to see recommended and past repairs
              </Text>
              <Text style={styles.carsDescription}>
                Swipe to browse your cars ({cars.length} cars)
              </Text>
            </View>

            <ScrollView
              horizontal
              pagingEnabled
              showsHorizontalScrollIndicator={false}
              style={styles.carsSlider}
              contentContainerStyle={styles.carsSliderContent}
              refreshControl={
                <RefreshControl
                  refreshing={refreshing}
                  onRefresh={loadCars}
                  colors={["#2C4EEE"]}
                  tintColor="#2C4EEE"
                />
              }
            >
              {cars.map((car, index) => renderCarSlide(car, index))}
            </ScrollView>

            <View style={styles.bottomButtonsContainer}>
              <CustomButton
                title="Add Car"
                onPress={handleAddNewCar}
                icon="add"
                style={{ width: "60%", alignSelf: "center" }}
              />
            </View>
          </>
        )}
      </View>

      {/* Bottom Navigation */}
      <CustomBottomNavigation />

      <BackButton
        text="Back"
        position="bottom-left"
        onPress={() => router.push("/(tabs)/mycar")}
      />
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
      paddingTop: Platform.OS === "ios" ? 100 : 90,
      paddingBottom: 20,
      alignItems: "center",
    },
    pageTitle: {
      fontSize: 28,
      fontWeight: "bold",
      color: "#2C4EEE",
      textAlign: "center",
      marginBottom: 10,
    },
    content: {
      flex: 1,
      justifyContent: "space-between",
      alignItems: "center",
      paddingHorizontal: 32,
      paddingVertical: 40,
      marginBottom: 70,
      marginTop: 20,
    },
    loadingContainer: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
    },
    loadingText: {
      fontSize: 16,
      color: "#6c757d",
    },
    emptyState: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      paddingVertical: 40,
      width: "90%",
      alignSelf: "center",
    },
    emptyStateContent: {
      alignItems: "center",
      marginBottom: 40,
      flex: 1,
      justifyContent: "center",
    },
    emptyStateIcon: {
      marginBottom: 20,
    },
    emptyStateTitle: {
      fontSize: 22,
      fontWeight: "600",
      color: "#1a1a1a",
      marginTop: 0, // Remove extra margin to match other screens
      marginBottom: 20, // Match the spacing between header and title (10 from header + 10 from title)
      textAlign: "center",
    },
    emptyStateDescription: {
      fontSize: 16,
      color: "#4a4a4a",
      textAlign: "center",
      lineHeight: 24,
      paddingHorizontal: 20,
      paddingBottom: 0, // Remove extra padding to let space-evenly handle spacing
    },
    carsHeader: {
      alignItems: "center",
      marginBottom: 30,
      marginTop: 20,
    },
    carsTitle: {
      fontSize: 22,
      fontWeight: "600",
      color: "#1a1a1a",
      marginBottom: 12,
      textAlign: "center",
    },
    carsInstruction: {
      fontSize: 16,
      color: "#4a4a4a",
      textAlign: "center",
      lineHeight: 24,
      marginBottom: 12,
    },
    carsDescription: {
      fontSize: 16,
      color: "#4a4a4a",
      textAlign: "center",
      lineHeight: 24,
    },
    carsSlider: {
      width: width * 0.9,
      height: height * 0.35,
      marginBottom: 40,
      alignSelf: "center",
    },
    carsSliderContent: {
      alignItems: "center",
    },
    carSlide: {
      width: width * 0.9,
      height: height * 0.35,
      justifyContent: "center",
      alignItems: "center",
      position: "relative",
      marginHorizontal: 0,
    },
    carTextContainer: {
      width: "100%",
      height: "100%",
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "transparent",
      borderRadius: 16,
      padding: 24,
      borderWidth: 0,
    },
    carInfoRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      width: "100%",
      paddingHorizontal: 16,
      gap: 20,
    },
    carText: {
      fontSize: 18,
      fontWeight: "normal",
      color: "#1a1a1a",
      textAlign: "left",
      flex: 1,
      textShadowColor: "rgba(255, 255, 255, 0.8)",
      textShadowOffset: { width: 1, height: 1 },
      textShadowRadius: 2,
    },
    repairButton: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: "#2C4EEE",
      paddingHorizontal: 16,
      paddingVertical: 8,
      borderRadius: 8,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.3,
      shadowRadius: 4,
      elevation: 5,
    },
    repairButtonText: {
      color: "#ffffff",
      fontSize: 14,
      fontWeight: "600",
      marginLeft: 6,
    },
    bottomButtonsContainer: {
      paddingTop: 20,
      width: "80%",
      maxWidth: 300,
      alignItems: "center",
      alignSelf: "center",
      marginBottom: 20,
    },
  })
);
