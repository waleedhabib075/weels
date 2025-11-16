import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  Alert,
  Animated,
  Dimensions,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import {
  GestureHandlerRootView,
  PanGestureHandler,
  State,
} from "react-native-gesture-handler";
import BackButton from "./components/BackButton";

const { width: screenWidth, height: screenHeight } = Dimensions.get("window");

interface Car {
  id: string;
  make: string;
  model: string;
  year: number;
  trim?: string;
  price: number;
  image?: string;
  mileage?: number;
  fuelType?: string;
  transmission?: string;
}

// Sample car data - in real app, this would come from your API
const sampleCars: Car[] = [
  {
    id: "1",
    make: "Toyota",
    model: "Camry",
    year: 2022,
    trim: "LE",
    price: 28000,
    mileage: 15000,
    fuelType: "Hybrid",
    transmission: "CVT",
  },
  {
    id: "2",
    make: "Honda",
    model: "Civic",
    year: 2021,
    trim: "Sport",
    price: 25000,
    mileage: 22000,
    fuelType: "Gasoline",
    transmission: "Manual",
  },
  {
    id: "3",
    make: "BMW",
    model: "3 Series",
    year: 2023,
    trim: "330i",
    price: 45000,
    mileage: 5000,
    fuelType: "Gasoline",
    transmission: "Automatic",
  },
  {
    id: "4",
    make: "Tesla",
    model: "Model 3",
    year: 2023,
    trim: "Standard Range",
    price: 40000,
    mileage: 8000,
    fuelType: "Electric",
    transmission: "Automatic",
  },
  {
    id: "5",
    make: "Audi",
    model: "A4",
    year: 2022,
    trim: "Premium",
    price: 42000,
    mileage: 18000,
    fuelType: "Gasoline",
    transmission: "Automatic",
  },
];

export default function CarSwipeScreen() {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [savedCars, setSavedCars] = useState<Car[]>([]);
  const [rejectedCars, setRejectedCars] = useState<Car[]>([]);
  const [currentCard, setCurrentCard] = useState<Car | null>(sampleCars[0]);

  const translateX = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(0)).current;
  const rotate = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (currentIndex < sampleCars.length) {
      setCurrentCard(sampleCars[currentIndex]);
    } else {
      setCurrentCard(null);
    }
  }, [currentIndex]);

  const handleSwipe = (direction: "left" | "right") => {
    if (!currentCard) return;

    const toValue = direction === "right" ? screenWidth : -screenWidth;
    const rotateValue = direction === "right" ? 1 : -1;

    Animated.parallel([
      Animated.timing(translateX, {
        toValue,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(rotate, {
        toValue: rotateValue,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(scale, {
        toValue: 0.8,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start(() => {
      // Handle the swipe action
      if (direction === "right") {
        // Accept - save to backend
        setSavedCars((prev) => [...prev, currentCard]);
        saveCarToBackend(currentCard);
        Alert.alert(
          "Saved!",
          `${currentCard.year} ${currentCard.make} ${currentCard.model} has been saved to your preferences.`
        );
      } else {
        // Reject
        setRejectedCars((prev) => [...prev, currentCard]);
        Alert.alert(
          "Rejected",
          `${currentCard.year} ${currentCard.make} ${currentCard.model} has been rejected.`
        );
      }

      // Move to next card
      setCurrentIndex((prev) => prev + 1);

      // Reset animations
      translateX.setValue(0);
      translateY.setValue(0);
      rotate.setValue(0);
      scale.setValue(1);
    });
  };

  const saveCarToBackend = async (car: Car) => {
    try {
      // Here you would make an API call to save the car to your Postgres database
      // Example:
      // await fetch('/api/saved-cars', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({
      //     userId: currentUserId,
      //     carId: car.id,
      //     make: car.make,
      //     model: car.model,
      //     year: car.year,
      //     trim: car.trim,
      //     price: car.price,
      //     // ... other car properties
      //   })
      // });

      console.log("Saving car to backend:", car);
    } catch (error) {
      console.error("Error saving car:", error);
    }
  };

  const onGestureEvent = Animated.event(
    [{ nativeEvent: { translationX: translateX, translationY: translateY } }],
    { useNativeDriver: true }
  );

  const onHandlerStateChange = (event: any) => {
    if (event.nativeEvent.state === State.END) {
      const { translationX, translationY } = event.nativeEvent;

      if (Math.abs(translationX) > screenWidth * 0.3) {
        // Swipe threshold reached
        const direction = translationX > 0 ? "right" : "left";
        handleSwipe(direction);
      } else {
        // Return to center
        Animated.parallel([
          Animated.spring(translateX, {
            toValue: 0,
            useNativeDriver: true,
          }),
          Animated.spring(translateY, {
            toValue: 0,
            useNativeDriver: true,
          }),
          Animated.spring(rotate, {
            toValue: 0,
            useNativeDriver: true,
          }),
          Animated.spring(scale, {
            toValue: 1,
            useNativeDriver: true,
          }),
        ]).start();
      }
    }
  };

  const rotateInterpolate = rotate.interpolate({
    inputRange: [-1, 0, 1],
    outputRange: ["-30deg", "0deg", "30deg"],
  });

  if (!currentCard) {
    return (
      <GestureHandlerRootView style={{ flex: 1 }}>
        <SafeAreaView style={styles.container}>
          <View style={styles.header}>
            <BackButton
              text="Back"
              position="bottom-left"
              onPress={() => router.back()}
            />
            <Text style={styles.pageTitle}>CAR SWIPE</Text>
          </View>
          <View style={styles.completedContainer}>
            <Ionicons name="checkmark-circle" size={80} color="#0f9336" />
            <Text style={styles.completedTitle}>All Done!</Text>
            <Text style={styles.completedText}>
              You've reviewed all available cars.{"\n"}
              Saved: {savedCars.length} cars{"\n"}
              Rejected: {rejectedCars.length} cars
            </Text>
            <TouchableOpacity
              style={styles.restartButton}
              onPress={() => {
                setCurrentIndex(0);
                setSavedCars([]);
                setRejectedCars([]);
              }}
            >
              <Text style={styles.restartButtonText}>Start Over</Text>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </GestureHandlerRootView>
    );
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <BackButton
            text="Back"
            position="bottom-left"
            onPress={() => router.back()}
          />
          <Text style={styles.pageTitle}>CAR SWIPE</Text>
        </View>

        <View style={styles.swipeContainer}>
          <Text style={styles.instructionText}>
            Swipe right to save, left to reject
          </Text>

          <View style={styles.cardContainer}>
            <PanGestureHandler
              onGestureEvent={onGestureEvent}
              onHandlerStateChange={onHandlerStateChange}
            >
              <Animated.View
                style={[
                  styles.card,
                  {
                    transform: [
                      { translateX },
                      { translateY },
                      { rotate: rotateInterpolate },
                      { scale },
                    ],
                  },
                ]}
              >
                <View style={styles.cardImage}>
                  <Ionicons name="car" size={120} color="#0f9336" />
                </View>

                <View style={styles.cardContent}>
                  <Text style={styles.carTitle}>
                    {currentCard.year} {currentCard.make} {currentCard.model}
                  </Text>
                  {currentCard.trim && (
                    <Text style={styles.carTrim}>{currentCard.trim}</Text>
                  )}

                  <View style={styles.carDetails}>
                    <View style={styles.detailRow}>
                      <Ionicons name="cash" size={20} color="#666" />
                      <Text style={styles.detailText}>
                        ${currentCard.price.toLocaleString()}
                      </Text>
                    </View>

                    {currentCard.mileage && (
                      <View style={styles.detailRow}>
                        <Ionicons name="speedometer" size={20} color="#666" />
                        <Text style={styles.detailText}>
                          {currentCard.mileage.toLocaleString()} miles
                        </Text>
                      </View>
                    )}

                    {currentCard.fuelType && (
                      <View style={styles.detailRow}>
                        <Ionicons name="flash" size={20} color="#666" />
                        <Text style={styles.detailText}>
                          {currentCard.fuelType}
                        </Text>
                      </View>
                    )}

                    {currentCard.transmission && (
                      <View style={styles.detailRow}>
                        <Ionicons name="settings" size={20} color="#666" />
                        <Text style={styles.detailText}>
                          {currentCard.transmission}
                        </Text>
                      </View>
                    )}
                  </View>
                </View>
              </Animated.View>
            </PanGestureHandler>
          </View>

          <View style={styles.actionButtons}>
            <TouchableOpacity
              style={[styles.actionButton, styles.rejectButton]}
              onPress={() => handleSwipe("left")}
            >
              <Ionicons name="close" size={30} color="#fff" />
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.actionButton, styles.acceptButton]}
              onPress={() => handleSwipe("right")}
            >
              <Ionicons name="heart" size={30} color="#fff" />
            </TouchableOpacity>
          </View>

          <Text style={styles.progressText}>
            {currentIndex + 1} of {sampleCars.length}
          </Text>
        </View>
      </SafeAreaView>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    paddingTop: 50,
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  pageTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1a1a1a",
    marginLeft: 16,
  },
  swipeContainer: {
    flex: 1,
    padding: 20,
    alignItems: "center",
  },
  instructionText: {
    fontSize: 16,
    color: "#666",
    marginBottom: 30,
    textAlign: "center",
  },
  cardContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
  },
  card: {
    width: screenWidth - 40,
    height: screenHeight * 0.6,
    backgroundColor: "#fff",
    borderRadius: 20,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  cardImage: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f0f0f0",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  cardContent: {
    padding: 20,
  },
  carTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1a1a1a",
    marginBottom: 5,
  },
  carTrim: {
    fontSize: 16,
    color: "#666",
    marginBottom: 20,
  },
  carDetails: {
    gap: 10,
  },
  detailRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  detailText: {
    fontSize: 16,
    color: "#666",
  },
  actionButtons: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "100%",
    marginTop: 30,
  },
  actionButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  rejectButton: {
    backgroundColor: "#ff4444",
  },
  acceptButton: {
    backgroundColor: "#00aa00",
  },
  progressText: {
    fontSize: 14,
    color: "#666",
    marginTop: 20,
  },
  completedContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  completedTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1a1a1a",
    marginTop: 20,
    marginBottom: 10,
  },
  completedText: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    lineHeight: 24,
    marginBottom: 30,
  },
  restartButton: {
    backgroundColor: "#0f9336",
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
  },
  restartButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
    textTransform: "uppercase",
  },
});
