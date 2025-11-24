import BackButton from "@/app/components/BackButton";
import { useCarSearch } from "@/context/preferencesContext";
import { createThemedStyles } from "@/hooks/useTheme";
import { filterCars } from "@/utils/carFilterUtils";
import { getFontStyle } from "@/utils/fontHelper";
import { FontAwesome } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useMemo, useState } from "react";
import {
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Swiper from "react-native-deck-swiper";
import { cars } from "../../../constants/cars";

const { width, height } = Dimensions.get("window");

export default function weelsdeal() {
  const router = useRouter();
  const styles = useStyles();
  const { filters } = useCarSearch();

  // TODO: Replace with FastAPI integration
  // const [apiCars, setApiCars] = useState([]);
  // useEffect(() => {
  //   fetchCarsFromAPI(filters).then(setApiCars);
  // }, [filters]);

  // Filter cars based on global filters (temporary - will be replaced with FastAPI data)
  const filteredCards = useMemo(
    () => filterCars(cars, filters),
    [cars, filters]
  );

  // State to track current card index
  const [currentCardIndex, setCurrentCardIndex] = useState(0);

  // Get current car details based on index
  const currentCar = filteredCards[currentCardIndex % filteredCards.length];

  // Format price with commas
  const formatPrice = (price: any) => {
    return "$" + price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  // If no cars match the filters
  if (filteredCards.length === 0) {
    return (
      <View style={styles.container}>
        <View style={styles.topBar}>
          <BackButton
            text="Back"
            position="bottom-left"
            onPress={() => router.push("/filters")}
          />
          <Text style={styles.headerText}>WEELS DEALS - CARS AVAILABLE </Text>
        </View>
        <View style={styles.emptyStateContainer}>
          <Text style={styles.emptyStateText}>
            Cars Available Owned by weels
          </Text>
          <TouchableOpacity
            style={styles.adjustFiltersButton}
            onPress={() => router.push("/filters")}
          >
            <Text style={styles.adjustFiltersButtonText}>Adjust Filters</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <BackButton
          text="Back"
          position="bottom-left"
          onPress={() => router.push("/filters")}
        />
        <Text style={styles.firstInstructionText}>CARS AVAILABLE</Text>
      </View>
      <ScrollView style={styles.scrollView}>
        <View style={styles.mainContainer}>
          {/* First instruction line */}
          <View style={styles.firstInstructionContainer}>
            <Text style={styles.headerText}>
              Cars Available Matching Search
            </Text>
          </View>

          {/* Swipe instruction header - Updated with proper positioning */}

          {/* Swiper component */}
          <View style={styles.swiperContainer}>
            <Swiper
              cards={filteredCards}
              renderCard={(card) => (
                <View style={styles.card}>
                  <Image
                    source={{ uri: card.image }}
                    style={styles.cardImage}
                    resizeMode="cover"
                  />
                </View>
              )}
              onSwiped={(cardIndex) => {
                console.log(`Card ${cardIndex} swiped`);
                setCurrentCardIndex(cardIndex + 1);
              }}
              onSwipedAll={() => console.log("All cards swiped")}
              cardIndex={0}
              backgroundColor={"transparent"}
              stackSize={3}
              stackSeparation={1}
              stackScale={2}
              infinite
              animateOverlayLabelsOpacity
              verticalSwipe={false}
              horizontalThreshold={40}
              disableBottomSwipe={true}
              disableTopSwipe={true}
              marginTop={0}
              marginBottom={0}
              outputRotationRange={["-10deg", "0deg", "10deg"]}
            />
          </View>

          <View style={styles.instructionContainer}>
            <View style={styles.leftInstructionRow}>
              <FontAwesome name="caret-left" size={20} color="#0f9336" />
              <Text style={styles.instructionText}>Reject</Text>
            </View>
            <Text style={{}}>Swipe</Text>

            <View style={styles.rightInstructionRow}>
              <Text style={styles.instructionText}>Accept</Text>
              <FontAwesome name="caret-right" size={20} color="#0f9336" />
            </View>
          </View>

          {/* Car details section */}
          <View style={styles.detailsContainer}>
            <View style={styles.headerSection}>
              <Text style={styles.carName}>{currentCar.name}</Text>
              <Text style={styles.carPrice}>
                {formatPrice(currentCar.price)}
              </Text>
            </View>

            <View style={styles.detailsGrid}>
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>Category</Text>
                <Text style={styles.detailValue}>{currentCar.category}</Text>
              </View>
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>Body</Text>
                <Text style={styles.detailValue}>{currentCar.body}</Text>
              </View>
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>Engine</Text>
                <Text style={styles.detailValue}>{currentCar.engine}</Text>
              </View>
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>Transmission</Text>
                <Text style={styles.detailValue}>
                  {currentCar.transmission}
                </Text>
              </View>
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>Drivetrain</Text>
                <Text style={styles.detailValue}>{currentCar.drivetrain}</Text>
              </View>
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>Manufacturer</Text>
                <Text style={styles.detailValue}>
                  {currentCar.manufacturer}
                </Text>
              </View>
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>Color</Text>
                <Text style={styles.detailValue}>{currentCar.color}</Text>
              </View>
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>Design</Text>
                <Text style={styles.detailValue}>{currentCar.designSpecs}</Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={styles.fixedButtonContainer}>
        <TouchableOpacity
          style={styles.detailsButton}
          onPress={() =>
            router.push({
              pathname: "/carDetails",
              params: { carId: currentCar.id },
            })
          }
        >
          <Text style={styles.detailsButtonText}>Full Details</Text>
        </TouchableOpacity>
      </View>
      <BackButton
        text="Back"
        position="bottom-left"
        onPress={() => router.push("/(tabs)/carsearch")}
        // style={{ top: 10 }}
      />
    </View>
  );
}

const useStyles = createThemedStyles((theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    topBar: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: theme.colors.background,
      paddingHorizontal: theme.spacing.screenPadding,
      paddingTop: 50,
      paddingBottom: theme.spacing.lg,
      position: "relative",
    },
    icon: {
      width: 24,
      height: 24,
    },
    headerText: {
      ...getFontStyle("Montserrat", "600"),
      fontSize: theme.typography.fontSize.lg,
      color: "#0f9336",
      justifyContent: "center",
    },
    scrollView: {
      flex: 1,
      backgroundColor: theme.colors.background,
      paddingBottom: 80,
    },
    mainContainer: {
      flex: 1,
      backgroundColor: theme.colors.background,
      alignItems: "center",
      paddingBottom: 80,
    },
    firstInstructionContainer: {
      width: width - 40,
      marginTop: theme.spacing.md,
      alignItems: "center",
      marginBottom: theme.spacing.lg,
    },
    firstInstructionText: {
      fontSize: 22,
      fontWeight: "bold",
      color: "#0f9336",
      textAlign: "center",
      lineHeight: 28,
    },
    instructionContainer: {
      width: width - 40,
      marginTop: theme.spacing.sm,
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingHorizontal: 20,
    },
    leftInstructionRow: {
      flexDirection: "row",
      alignItems: "center",
      flex: 1,
      justifyContent: "flex-start",
    },
    rightInstructionRow: {
      flexDirection: "row",
      alignItems: "center",
      flex: 1,
      justifyContent: "flex-end",
    },
    instructionText: {
      fontSize: 16,
      fontWeight: "bold",
      color: "#0f9336",
      textAlign: "center",
      lineHeight: 24,
      marginHorizontal: 8,
    },
    arrowText: {
      fontSize: 20,
      fontWeight: "bold",
      color: "#0f9336",
      marginHorizontal: 4,
    },
    swiperContainer: {
      height: 270,
      width: width,
      overflow: "hidden",
    },
    card: {
      width: width - 40,
      height: 250,
      borderRadius: theme.borderRadius.md,
      justifyContent: "center",
      alignItems: "center",
      elevation: theme.shadows.md.elevation,
      backgroundColor: theme.colors.card,
      position: "absolute",
      top: -50,
    },
    cardImage: {
      width: "100%",
      height: "100%",
      borderRadius: theme.borderRadius.md,
    },
    detailsContainer: {
      width: width - 40,
      backgroundColor: theme.colors.card,
      borderRadius: theme.borderRadius.md,
      padding: theme.spacing.md,
      marginTop: theme.spacing.lg,
    },
    headerSection: {
      marginBottom: theme.spacing.lg,
    },
    carName: {
      ...getFontStyle("Montserrat", "600"),
      fontSize: theme.typography.fontSize.xl,
    },
    carPrice: {
      fontSize: theme.typography.fontSize.lg,
      ...getFontStyle("Montserrat", "600"),
      marginTop: theme.spacing.xs,
    },
    detailsGrid: {
      flexDirection: "row",
      flexWrap: "wrap",
      justifyContent: "space-between",
    },
    detailItem: {
      width: "48%",
      marginBottom: theme.spacing.lg,
      paddingHorizontal: theme.spacing.xs,
    },
    detailLabel: {
      ...getFontStyle("Montserrat", "500"),
      fontSize: theme.typography.fontSize.md,
      marginBottom: theme.spacing.xxs,
    },
    detailValue: {
      ...getFontStyle("Montserrat", "400"),
      fontSize: theme.typography.fontSize.sm,
      color: theme.colors.text.secondary,
    },
    fixedButtonContainer: {
      position: "absolute",
      bottom: 0,
      left: 0,
      right: 0,
      backgroundColor: theme.colors.background,
      paddingVertical: theme.spacing.lg,
      paddingHorizontal: theme.spacing.xl,
      alignItems: "center",
      justifyContent: "center",
      width: "100%",
    },
    detailsButton: {
      backgroundColor: theme.colors.primary,
      borderRadius: theme.borderRadius.md,
      paddingHorizontal: theme.components.button.paddingHorizontal,
      height: theme.components.button.height,
      alignItems: "center",
      justifyContent: "center",
      width: "103%",
    },
    detailsButtonText: {
      color: theme.colors.text.inverse,
      fontSize: theme.typography.fontSize.md,
      ...getFontStyle("Montserrat", "600"),
    },
    emptyStateContainer: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      paddingHorizontal: theme.spacing.xl,
    },
    emptyStateText: {
      ...getFontStyle("Montserrat", "400"),
      fontSize: theme.typography.fontSize.lg,
      color: theme.colors.text.secondary,
      textAlign: "center",
      marginBottom: theme.spacing.lg,
    },
    adjustFiltersButton: {
      backgroundColor: theme.colors.primary,
      borderRadius: theme.borderRadius.md,
      paddingHorizontal: theme.components.button.paddingHorizontal,
      height: theme.components.button.height,
      alignItems: "center",
      justifyContent: "center",
    },
    adjustFiltersButtonText: {
      ...getFontStyle("Montserrat", "600"),
      color: theme.colors.text.inverse,
      fontSize: theme.typography.fontSize.md,
      fontWeight: theme.typography.fontWeight.medium,
    },
  })
);
