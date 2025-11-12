import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Dimensions,
  Image,
  Keyboard,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import Animated, {
  interpolate,
  runOnJS,
  useAnimatedGestureHandler,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import CardStackSwiper from "./carsSwipers";
import BackButton from "./components/BackButton";
import CurrencyInputWithSlider from "./components/priceInput";

interface Car {
  id: number;
  name: string;
  price: number;
  category: string;
  body: string;
  engine: string;
  transmission: string;
  drivetrain: string;
  mfg: string;
  color: string;
  designSpecs: string;
  image?: string;
}

interface FormErrors {
  price: string;
  category: string;
  body: string;
  engine: string;
  transmission: string;
  drivetrain: string;
  mfg: string;
  color: string;
  designSpecs: string;
}

interface FormFields {
  price: string;
  category: string;
  body: string;
  engine: string;
  transmission: string;
  drivetrain: string;
  mfg: string;
  color: string;
  designSpecs: string;
}

const SCREEN_WIDTH = Dimensions.get("window").width;
const SWIPE_THRESHOLD = 120;

const carsData: Car[] = [
  {
    id: 1,
    name: "Toyota Supra",
    price: 50000,
    category: "Sports Car",
    body: "Coupe",
    engine: "V6 Turbo",
    transmission: "Automatic",
    drivetrain: "RWD",
    mfg: "Toyota",
    color: "Red",
    designSpecs: "High Performance",
    image:
      "https://www.toyota.com/imgix/content/dam/toyota/vehicles/2024/gr-supra/premium/compare/Renaissance-Red-2.0-featured-image.png",
  },
  {
    id: 2,
    name: "Ford Mustang GT",
    price: 45000,
    category: "Muscle Car",
    body: "Coupe",
    engine: "V8",
    transmission: "Manual",
    drivetrain: "RWD",
    mfg: "Ford",
    color: "Blue",
    designSpecs: "Classic Muscle",
    image:
      "https://build.ford.com/dig/Ford/Mustang/2024/HD-TILE/Image%5B%7CFord%7CMustang%7C2024%7C1%7C1.%7C300A.P8C..PB3..88C.89B.13B.649.~2WL00_BCMAB.58V.DR--C.CLE.44X.GT.573.43M.SRR.99F.%5D/EXT/1/vehicle.png",
  },
  {
    id: 3,
    name: "Honda Civic Type R",
    price: 42000,
    category: "Hatchback",
    body: "Compact",
    engine: "I4 Turbo",
    transmission: "Manual",
    drivetrain: "FWD",
    mfg: "Honda",
    color: "White",
    designSpecs: "Track Ready",
    image:
      "https://automobiles.honda.com/-/media/Honda-Automobiles/Vehicles/2023/civic-type-r/Feature-Promo/MY23-Civic-Type-R-HP-Feature-1400-2x.jpg",
  },
  {
    id: 4,
    name: "Chevrolet Silverado 1500",
    price: 52000,
    category: "Truck",
    body: "Pickup",
    engine: "V8",
    transmission: "Automatic",
    drivetrain: "4WD",
    mfg: "Chevrolet",
    color: "Black",
    designSpecs: "Heavy-Duty",
    image:
      "https://www.chevrolet.com/content/dam/chevrolet/na/us/english/index/vehicles/2023/trucks/silverado-1500/01-images/colorizer/black.jpg",
  },
  {
    id: 5,
    name: "Ferrari 488 Spider",
    price: 280000,
    category: "Sports Car",
    body: "Convertible",
    engine: "V8 Twin Turbo",
    transmission: "Automatic",
    drivetrain: "RWD",
    mfg: "Ferrari",
    color: "Yellow",
    designSpecs: "Exotic Supercar",
    image:
      "https://cdn.ferrari.com/cms/network/media/img/resize/5d70078bd0ebd47942717fc8-ferrari-488-pista-spider-2018-modelpage-header?width=1920&height=1080",
  },
];

interface CardProps {
  card: Car;
  translateX: Animated.SharedValue<number>;
  translateY: Animated.SharedValue<number>;
  gestureHandler: any;
  cardStyle: any;
}

interface InputFieldProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  error?: string;
}

const InputField = ({ label, value, onChangeText, error }: InputFieldProps) => (
  <View style={styles.inputContainer}>
    <Text style={styles.inputLabel}>{label}</Text>
    <TextInput
      value={value}
      onChangeText={onChangeText}
      style={[styles.input, error ? styles.inputError : null]}
      placeholderTextColor="#9CA3AF"
    />
    {error ? <Text style={styles.errorText}>{error}</Text> : null}
  </View>
);

export default function QuestionnaireScreen() {
  const [filters, setFilters] = useState<FormFields>({
    price: "",
    category: "",
    body: "",
    engine: "",
    transmission: "",
    drivetrain: "",
    mfg: "",
    color: "",
    designSpecs: "",
  });

  const [errors, setErrors] = useState<FormErrors>({
    price: "",
    category: "",
    body: "",
    engine: "",
    transmission: "",
    drivetrain: "",
    mfg: "",
    color: "",
    designSpecs: "",
  });

  const [filteredCars, setFilteredCars] = useState<Car[]>(carsData);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [savedCars, setSavedCars] = useState<Car[]>([]);
  const [rejectedCars, setRejectedCars] = useState<Car[]>([]);

  const router = useRouter();
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);

  const validateField = (field: keyof FormFields, value: string): string => {
    if (!value.trim()) {
      return `${field.charAt(0).toUpperCase() + field.slice(1)} is required`;
    }

    if (field === "price") {
      const numValue = Number(value);
      if (isNaN(numValue) || numValue <= 0) {
        return "Price must be a valid positive number";
      }
    }

    if (field === "category" && value.trim().length < 2) {
      return "Category must be at least 2 characters";
    }

    return "";
  };

  const handleInputChange = (field: keyof FormFields, value: string) => {
    const error = validateField(field, value);
    setErrors((prev) => ({ ...prev, [field]: error }));

    setFilters((prev) => ({ ...prev, [field]: value }));

    const newFilteredCars = carsData.filter((car) =>
      Object.entries({ ...filters, [field]: value }).every(
        ([key, filterValue]) =>
          filterValue === "" ||
          String(car[key as keyof Car])
            .toLowerCase()
            .includes(filterValue.toLowerCase())
      )
    );
    setFilteredCars(newFilteredCars);
    setCurrentIndex(0);
  };

  const handleSwipe = (direction: "left" | "right") => {
    const currentCard = filteredCars[currentIndex];
    if (currentCard) {
      if (direction === "right") {
        setSavedCars((prev) => [...prev, currentCard]);
      } else {
        setRejectedCars((prev) => [...prev, currentCard]);
      }
    }
    setCurrentIndex((prev) => prev + 1);
    translateX.value = 0;
    translateY.value = 0;
  };

  const gestureHandler = useAnimatedGestureHandler({
    onStart: (_, context: any) => {
      context.startX = translateX.value;
      context.startY = translateY.value;
    },
    onActive: (event, context) => {
      translateX.value = context.startX + event.translationX;
      translateY.value = context.startY + event.translationY;
    },
    onEnd: (event) => {
      if (event.translationX > SWIPE_THRESHOLD) {
        translateX.value = withTiming(SCREEN_WIDTH, {}, () => {
          runOnJS(handleSwipe)("right");
        });
      } else if (event.translationX < -SWIPE_THRESHOLD) {
        translateX.value = withTiming(-SCREEN_WIDTH, {}, () => {
          runOnJS(handleSwipe)("left");
        });
      } else {
        translateX.value = withSpring(0);
        translateY.value = withSpring(0);
      }
    },
  });

  const cardStyle = useAnimatedStyle(() => {
    const rotation = interpolate(
      translateX.value,
      [-SCREEN_WIDTH / 2, 0, SCREEN_WIDTH / 2],
      [-30, 0, 30]
    );

    return {
      transform: [
        { translateX: translateX.value },
        { translateY: translateY.value },
        { rotate: `${rotation}deg` },
      ] as const,
    };
  });

  const handleSubmit = () => {
    const newErrors: FormErrors = {} as FormErrors;
    let hasErrors = false;

    setErrors(newErrors);

    if (!hasErrors) {
      router.push("/search");
    } else {
      Alert.alert(
        "Validation Error",
        "Please fill in all required fields correctly.",
        [{ text: "OK" }]
      );
    }
  };

  return (
    <GestureHandlerRootView style={styles.container}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.container}>
          <View style={styles.topBar}>
            <BackButton text="Back" position="bottom-left" />
            <Text>Questionaire</Text>
            <Image
              source={require("../assets/images/exit.png")}
              style={styles.icon}
            />
          </View>
          <View style={styles.newCont}>
            <CardStackSwiper />
          </View>

          <CurrencyInputWithSlider />

          <ScrollView
            style={styles.filtersContainer}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={styles.scrollContent}
          >
            {(Object.keys(filters) as Array<keyof FormFields>).map((key) => (
              <InputField
                key={key}
                label={key.charAt(0).toUpperCase() + key.slice(1)}
                value={filters[key]}
                onChangeText={(text) => handleInputChange(key, text)}
                error={errors[key]}
              />
            ))}

            <Pressable style={styles.submitButton} onPress={handleSubmit}>
              <Text style={styles.submitButtonText}>Submit</Text>
            </Pressable>
          </ScrollView>
        </View>
      </TouchableWithoutFeedback>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F0F0F0",
  },
  newCont: {
    maxHeight: 300,
    minHeight: 300,
  },
  topBar: {
    flex: 1,
    marginTop: 20,
    maxHeight: 60,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 15,
  },
  icon: {
    width: 30,
    height: 30,
  },
  swiperContainer: {
    height: Dimensions.get("window").height * 0.2,
    backgroundColor: "#F0F0F0",
    marginTop: 10,
  },
  card: {
    position: "absolute",
    width: SCREEN_WIDTH - 40,
    height: "100%",
    left: 20,
    borderRadius: 15,
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    overflow: "hidden",
  },
  cardImage: {
    width: "100%",
    height: "100%",
  },
  filtersContainer: {
    flex: 1,
    backgroundColor: "#F0F0F0",
    paddingHorizontal: 20,
  },
  scrollContent: {
    paddingTop: 20,
    paddingBottom: 40,
  },
  inputContainer: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: "400",
    color: "#1D262F",
    marginBottom: 5,
    fontFamily: "Montserrat",
  },
  input: {
    width: "100%",
    height: 50,
    borderRadius: 8,
    paddingHorizontal: 15,
    backgroundColor: "#FFFFFF",
    fontSize: 12,
    color: "gray",
    elevation: 2,
    fontFamily: "Montserrat",
  },
  inputError: {},
  errorText: {
    color: "red",
    fontSize: 14,
    marginTop: 5,
    fontFamily: "Montserrat",
  },
  statsContainer: {
    marginVertical: 24,
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 10,
  },
  statsText: {
    fontSize: 16,
    color: "#1D262F",
    marginBottom: 8,
  },
  submitButton: {
    width: "100%",
    backgroundColor: "#007AFF",
    height: 48,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
  },
  submitButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
    fontFamily: "Montserrat",
    textTransform: "uppercase",
  },
  noMoreCards: {
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    fontFamily: "Montserrat",
  },
  noMoreCardsText: {
    fontSize: 16,
    color: "#1D262F",
    fontFamily: "Montserrat",
  },
});
