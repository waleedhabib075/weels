import { getFontStyle } from "@/utils/fontHelper";
import { Ionicons } from "@expo/vector-icons";
import { router, useRouter } from "expo-router";
import React from "react";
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
    </View>
  );
};

const DealsScreen: React.FC = () => {
  const router = useRouter();
  const { theme } = useTheme();
  const styles = useStyles();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topContainer}>
        <View>
          <Text style={styles.headerText}>Hey John!</Text>
        </View>
        <Ionicons name={"heart-outline"} size={20} />
      </View>

      <ScrollView style={styles.scrollView}>
        {cars.map((car) => (
          <CarCard
            key={car.id}
            car={car}
            onFavoritePress={() => toggleFavorite}
            theme={theme}
            styles={styles}
          />
        ))}
      </ScrollView>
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
    header: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      padding: theme.spacing.lg,
      backgroundColor: theme.colors.card,
    },
    headerTitle: {
      fontSize: theme.typography.fontSize.lg,
      ...getFontStyle("Montserrat", "600"),
      color: theme.colors.primary,
    },
    headerRight: {
      fontSize: theme.typography.fontSize.lg,
      ...getFontStyle("Montserrat", "500"),
      color: theme.colors.primary,
    },
    scrollView: {
      flex: 1,
      padding: theme.spacing.lg,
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
      alignContent: "center",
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
      alignContent: "center",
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
      width: "32%",
      justifyContent: "center",
      textAlign: "center",
      alignContent: "center",
    },
    priceText: {
      flex: 1,
      fontSize: theme.typography.fontSize.xs,
      ...getFontStyle("Montserrat", "400"),
      paddingHorizontal: theme.spacing.xl,
    },
  })
);

export default DealsScreen;
