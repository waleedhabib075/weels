import { createThemedStyles, useTheme } from "@/hooks/useTheme";
import { Car as CarType, getCars } from "@/utils/carStorage";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect, useRouter } from "expo-router";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Dimensions,
  FlatList,
  Image,
  Platform,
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
  const [currentCarIndex, setCurrentCarIndex] = useState(0);
  const flatListRef = useRef<FlatList<any>>(null);
  const scrollViewRef = useRef<ScrollView>(null);
  const [instructionHeight, setInstructionHeight] = useState(0);

  const loadCars = useCallback(async () => {
    try {
      const savedCars = await getCars();
      console.log("Loaded cars:", savedCars); // Debug log
      setCars(savedCars);
      setCurrentCarIndex(0); // Reset to first car when loading
    } catch (error) {
      console.error("Error loading cars:", error);
    } finally {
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

    console.log("carDisplayText:", carDisplayText); // Debug log

    return (
      <View key={car.id} style={styles.carSlideWrapper}>
        {/* Car Make/Model/Year above image */}
        <View style={styles.carTitleWrapper}>
          <Text
            style={styles.carTitleText}
            numberOfLines={2}
            ellipsizeMode="tail"
          >
            {carDisplayText || "Car Details"}
          </Text>
        </View>

        <TouchableOpacity
          style={styles.carSlide}
          onPress={() => handleCarPress(car)}
          activeOpacity={0.9}
        >
          {/* Car Image Background */}
          {car.images && car.images.length > 0 ? (
            <Image
              source={{ uri: car.images[0].uri }}
              style={styles.carImageBackground}
              resizeMode="contain"
            />
          ) : (
            <View style={styles.imagePlaceholder}>
              <Ionicons name="car-sport" size={60} color="#0f9336" />
            </View>
          )}
        </TouchableOpacity>
      </View>
    );
  };

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Ionicons name="car-outline" size={48} color="#0f9336" />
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
                <Ionicons name="car-outline" size={80} color="#0f9336" />
              </View>
              <Text style={styles.emptyStateTitle}>No cars added yet</Text>
              <Text style={styles.emptyStateDescription}>
                Click on the Repair button to see recommended and past repairs
              </Text>
            </View>
            <CustomButton
              title="Add Car"
              onPress={handleAddNewCar}
              icon="add-circle"
              style={{ width: "60%", alignSelf: "center", minHeight: 50 }}
            />
          </View>
        ) : (
          <>
            <Text style={styles.carsTitle}>Tracking Repairs</Text>
            <View style={styles.carsHeader}>
              <View style={styles.carsHeaderBetween}>
                {/* Spacer equal to instruction height to center the title */}
                <View style={{ height: instructionHeight }} />
                <Text
                  style={styles.carsInstruction}
                  onLayout={(e) =>
                    setInstructionHeight(e.nativeEvent.layout.height)
                  }
                >
                  Click on the Repair button to see recommended and past repairs
                </Text>
              </View>
              {cars.length > 1 && (
                <View style={styles.carsDescriptionRow}>
                  <Text style={styles.carsDescription}>
                    <Text style={{ color: "#0f9336", fontWeight: "700" }}>
                      Swipe
                    </Text>{" "}
                    to browse your cars ({cars.length}{" "}
                    {cars.length === 1 ? "car" : "cars"})
                  </Text>
                  <Ionicons name="arrow-forward" size={20} color="#0f9336" />
                </View>
              )}
            </View>

            {/* Pagination Dots */}
            {cars.length > 1 && (
              <View style={styles.paginationContainer}>
                {cars.map((_, index) => (
                  <TouchableOpacity
                    key={index}
                    style={[
                      styles.paginationDot,
                      index === currentCarIndex && styles.paginationDotActive,
                    ]}
                    onPress={() => {
                      if (Platform.OS === "web") {
                        const sv = scrollViewRef.current as any;
                        if (sv && typeof sv.scrollTo === "function") {
                          sv.scrollTo({
                            x: index * width * 0.9,
                            animated: true,
                          });
                        }
                        return;
                      }
                      const fl = flatListRef.current as any;
                      if (fl && typeof fl.scrollToIndex === "function") {
                        fl.scrollToIndex({ index, animated: true });
                      }
                    }}
                  />
                ))}
              </View>
            )}

            {Platform.OS === "web" ? (
              <ScrollView
                ref={scrollViewRef}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                style={styles.carsSlider}
                contentContainerStyle={styles.carsSliderContent}
                onMomentumScrollEnd={(event) => {
                  const contentOffsetX = event.nativeEvent.contentOffset.x;
                  const index = Math.round(contentOffsetX / (width * 0.9));
                  setCurrentCarIndex(index);
                }}
              >
                {cars.map((car, index) => renderCarSlide(car, index))}
              </ScrollView>
            ) : (
              <FlatList
                ref={flatListRef}
                data={cars}
                horizontal
                pagingEnabled
                keyExtractor={(item: Car) => item.id}
                showsHorizontalScrollIndicator={false}
                style={styles.carsSlider}
                contentContainerStyle={styles.carsSliderContent}
                renderItem={({ item, index }) =>
                  renderCarSlide(item as Car, index)
                }
                onMomentumScrollEnd={(event) => {
                  const contentOffsetX = event.nativeEvent.contentOffset.x;
                  const index = Math.round(contentOffsetX / (width * 0.9));
                  setCurrentCarIndex(index);
                }}
                getItemLayout={(data, index) => ({
                  length: width * 0.9,
                  offset: width * 0.9 * index,
                  index,
                })}
              />
            )}

            <View style={styles.bottomButtonsContainer}>
              {cars.length > 0 && cars[currentCarIndex] && (
                <CustomButton
                  title="Repairs"
                  onPress={() => handleRepairPress(cars[currentCarIndex])}
                  icon="build"
                  style={{ width: "45%", marginRight: 10 }}
                />
              )}
              <CustomButton
                title="Add Car"
                onPress={handleAddNewCar}
                icon="add-circle"
                style={{
                  width: cars.length > 0 ? "45%" : "60%",
                  alignSelf: "center",
                }}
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
      paddingTop: Platform.OS === "ios" ? 60 : 50,
      alignItems: "center",
      justifyContent: "center",
      marginBottom: 10, // tighter spacing below "MY CARS"
    },
    pageTitle: {
      fontSize: 28,
      fontWeight: "bold",
      color: "#0f9336",
      textAlign: "center",
      marginBottom: -10,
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
      textAlign: "left",
    },
    emptyStateDescription: {
      fontSize: 16,
      color: "#4a4a4a",
      textAlign: "left",
      lineHeight: 24,
      paddingHorizontal: 20,
      paddingBottom: 0, // Remove extra padding to let space-evenly handle spacing
    },
    carsHeader: {
      alignItems: "center",
      justifyContent: "center",
      marginBottom: 25,
      marginTop: 10, // positions "Tracking Repairs" closer to MY CARS
    },
    carsHeaderBetween: {
      width: "100%",
      alignItems: "center",
      justifyContent: "space-between",
    },
    carsTitle: {
      fontSize: 22,
      fontWeight: "700",
      color: "#1a1a1a",
      textAlign: "center",
      paddingHorizontal: 20,
      marginVertical: 12, // balanced vertical space above and below
    },
    carsInstruction: {
      fontSize: 16,
      color: "#4a4a4a",
      textAlign: "left",
      lineHeight: 24,
      marginBottom: 12,
    },
    carsDescription: {
      fontSize: 16,
      color: "#4a4a4a",
      textAlign: "left",
      lineHeight: 24,
    },
    carsDescriptionRow: {
      width: "100%",
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    carsSlider: {
      width: width * 0.9,
      height: height * 0.6,
      marginBottom: 40,
      alignSelf: "center",
    },
    carsSliderContent: {
      alignItems: "flex-start",
      paddingVertical: 5,
      height: "100%",
    },
    carSlideWrapper: {
      width: width * 0.9,
      alignItems: "stretch",
      marginHorizontal: 0,
      justifyContent: "flex-start",
      paddingVertical: 0,
      height: "100%",
    },
    carSlide: {
      width: width * 0.9,
      flex: 1,
      minHeight: height * 0.3,
      justifyContent: "center",
      alignItems: "center",
      position: "relative",
      marginHorizontal: 0,
      borderRadius: 16,
      backgroundColor: "#ffffff",
      padding: 10,
    },
    carImageBackground: {
      width: "100%",
      height: "100%",
      backgroundColor: "#ffffff",
    },
    imagePlaceholder: {
      position: "absolute",
      width: "100%",
      height: "100%",
      top: 0,
      left: 0,
      backgroundColor: "#f0f0f0",
      justifyContent: "center",
      alignItems: "center",
    },
    imageOverlay: {
      position: "absolute",
      width: "100%",
      height: "100%",
      top: 0,
      left: 0,
      backgroundColor: "rgba(0, 0, 0, 0.2)",
    },
    carTitleWrapper: {
      width: "100%",
      backgroundColor: "#ffffff",
      paddingVertical: 10,
      paddingHorizontal: 20,
      marginBottom: 8,
      borderBottomWidth: 2,
      borderBottomColor: "#e0e0e0",
      minHeight: 55,
      maxHeight: 75,
      justifyContent: "center",
    },
    carTitleText: {
      fontSize: 22,
      fontWeight: "700",
      color: "#000000",
      textAlign: "left",
      width: "100%",
    },
    repairButtonText: {
      color: "#ffffff",
      fontSize: 14,
      fontWeight: "600",
      marginLeft: 6,
    },
    bottomButtonsContainer: {
      paddingTop: 20,
      width: "90%",
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      alignSelf: "center",
      marginBottom: 20,
      gap: 10,
    },
    paginationContainer: {
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      marginBottom: 15,
      gap: 8,
    },
    paginationDot: {
      width: 8,
      height: 8,
      borderRadius: 4,
      backgroundColor: "#d0d0d0",
    },
    paginationDotActive: {
      width: 24,
      backgroundColor: "#0f9336",
    },
  })
);
