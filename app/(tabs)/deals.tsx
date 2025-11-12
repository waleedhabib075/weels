import { getFontStyle } from "@/utils/fontHelper";
import { Ionicons } from "@expo/vector-icons";
import { router, useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Image,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Car, cars, toggleFavorite } from "../../constants/cars";
import { createThemedStyles, useTheme } from "../../hooks/useTheme";
import BackButton from "../components/BackButton";
import CustomBottomNavigation from "../components/customBottomNavigation";

interface CarCardProps {
  car: Car;
  onFavoritePress?: (id: number) => void;
  theme: any;
  styles: any;
}

const CarCard: React.FC<CarCardProps> = ({
  car,
  onFavoritePress,
  theme,
  styles,
}) => {
  return (
    <View style={styles.card}>
      <TouchableOpacity onPress={() => router.push("/carDetails")}>
        <View style={styles.cardHeader}>
          <View style={styles.circle}>
            <Image
              source={require("../../assets/images/logo.png")}
              style={styles.brandLogo}
            />
          </View>
          <Text style={styles.carName}>{car.name}</Text>
          <TouchableOpacity
            style={styles.heartButton}
            onPress={() => onFavoritePress?.(car.id)}
          >
            <Ionicons
              name={car.isFavorite ? "heart" : "heart-outline"}
              size={20}
            />
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
      <View style={styles.priceContainer}>
        <View style={styles.priceTag}>
          <Text style={styles.priceText}>{400} BHD</Text>
        </View>
        <View style={styles.priceTag}>
          <Text style={styles.priceText}>{400} BHD</Text>
        </View>
        <View style={styles.priceTag}>
          <Text style={styles.priceText}>{400} BHD</Text>
        </View>
      </View>
      <View style={styles.carImageCont}>
        <Image
          source={require("../../assets/images/porcshe.png")}
          style={styles.carImage}
        />
      </View>
      <View style={styles.cardButtons}>
        {/* <TouchableOpacity style={styles.previewButton}>
          <Text style={styles.buttonText}>Preview</Text>
        </TouchableOpacity> */}
        <TouchableOpacity
          style={styles.detailsButton}
          onPress={() => router.push("/carDetails")}
        >
          <Text style={styles.buttonText}>Full Details</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const DealsScreen: React.FC = () => {
  const router = useRouter();
  const { theme } = useTheme();
  const styles = useStyles();
  const [activeTab, setActiveTab] = useState<"featured" | "your">("featured");
  const [displayedCars, setDisplayedCars] = useState<Car[]>(cars);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = () => {
    router.push("/search");
  };

  const handleFavoritePress = (id: number) => {
    setDisplayedCars((prev) => toggleFavorite(id, prev));
  };

  const filteredCars =
    activeTab === "featured"
      ? displayedCars
      : displayedCars.filter((c) => c.isFavorite);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topContainer}>
        <Text style={styles.headerText}>Hey John!</Text>
        <Ionicons name={"heart-outline"} size={20} />
      </View>

      <View style={styles.tabBar}>
        <TouchableOpacity
          style={[
            styles.tabButton,
            activeTab === "featured" && styles.activeTab,
          ]}
          onPress={() => setActiveTab("featured")}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === "featured" ? styles.activeTabText : null,
            ]}
          >
            Featured Deals
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tabButton, activeTab === "your" && styles.activeTab]}
          onPress={() => setActiveTab("your")}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === "your" ? styles.activeTabText : null,
            ]}
          >
            Your Deals
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView}>
        {filteredCars.map((car) => (
          <CarCard
            key={car.id}
            car={car}
            onFavoritePress={handleFavoritePress}
            theme={theme}
            styles={styles}
          />
        ))}
      </ScrollView>
      <CustomBottomNavigation />

      <BackButton
        text="Back"
        position="bottom-left"
        onPress={() => {
          console.log("Deals: Navigating to carsearch");
          router.replace("/carsearch");
        }}
      />
    </SafeAreaView>
  );
};

const useStyles = createThemedStyles((theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
      paddingBottom: 100,
    },

    topContainer: {
      flex: 1,
      maxHeight: 60,
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingHorizontal: theme.spacing.screenPadding,
      marginTop: Platform.OS === "android" ? 30 : 0,
    },
    headerText: {
      fontSize: theme.typography.fontSize.xl,
      ...getFontStyle("Montserrat", "600"),
    },
    scrollView: {
      flex: 1,
      padding: theme.spacing.lg,
    },
    tabBar: {
      flexDirection: "row",
      justifyContent: "center",
      marginBottom: theme.spacing.md,
      gap: theme.spacing.md,
    },
    tabButton: {
      flex: 1, // Use flex: 1 for equal width as preview/details buttons
      paddingVertical: theme.spacing.sm,
      borderRadius: theme.borderRadius.md,
      backgroundColor: theme.colors.primary,
      alignItems: "center",
      maxWidth: 150, // Optional: limit max width for better appearance
    },
    activeTab: {},
    tabText: {
      ...getFontStyle("Montserrat", "500"),
      color: "#fff",
    },
    activeTabText: {
      color: "#fff",
    },
    card: {
      backgroundColor: theme.colors.card,
      borderRadius: theme.borderRadius.md,
      padding: theme.spacing.md,
      marginBottom: theme.spacing.md,
      ...theme.shadows.sm,
    },
    circle: {
      width: 40,
      height: 40,
      borderRadius: theme.borderRadius.md,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: theme.colors.background,
    },
    cardHeader: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: 0,
    },
    brandLogo: {
      width: 25,
      height: 25,
      resizeMode: "contain",
    },
    carName: {
      flex: 1,
      fontSize: theme.typography.fontSize.md,
      ...getFontStyle("Montserrat", "500"),
      marginLeft: theme.spacing.md,
    },
    heartButton: {
      padding: theme.spacing.xs,
    },
    carImageCont: {
      marginTop: theme.spacing.md,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: theme.colors.background,
      borderRadius: theme.borderRadius.md,
      height: 200,
      padding: theme.spacing.xl,
    },
    carImage: {
      width: "90%",
      height: 130,
    },
    priceContainer: {
      marginTop: theme.spacing.md,
      flexDirection: "row",
      justifyContent: "space-between",
      gap: theme.spacing.xs,
    },
    priceTag: {
      flex: 1,
      backgroundColor: theme.colors.background,
      padding: theme.spacing.sm,
      borderRadius: theme.borderRadius.md,
      justifyContent: "center",
    },
    priceText: {
      fontSize: theme.typography.fontSize.xs,
      ...getFontStyle("Montserrat", "400"),
      textAlign: "center",
    },
    cardButtons: {
      marginTop: theme.spacing.md,
      flexDirection: "row",
      justifyContent: "space-between",
      gap: theme.spacing.md,
    },
    previewButton: {
      flex: 1,
      backgroundColor: theme.colors.primary,
      padding: theme.spacing.sm,
      borderRadius: theme.borderRadius.md,
      alignItems: "center",
      minWidth: 0,
    },
    detailsButton: {
      flex: 1,
      marginHorizontal: 60,
      backgroundColor: theme.colors.primary,
      padding: theme.spacing.sm,
      borderRadius: theme.borderRadius.md,
      alignItems: "center",
      minWidth: 0,
    },
    buttonText: {
      ...getFontStyle("Montserrat", "700"),
      color: "#fff",
      textTransform: "uppercase",
    },
  })
);

export default DealsScreen;
