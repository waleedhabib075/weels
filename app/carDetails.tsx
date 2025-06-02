import { getFontStyle } from "@/utils/fontHelper";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
  Image,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { createThemedStyles, useTheme } from "../hooks/useTheme";

const CarDetailsScreen = () => {
  const { theme } = useTheme();
  const styles = useStyles();
  const router = useRouter();

  const car = {
    name: "Porsche",
    model: "GT3 RS",
    image: "../assets/images/car.png",
    topSpeed: "235 mph",
    power: "550 hp",
    engine: "4.0 L",
    acceleration: "2.3 sec",
    transmission: "Automatic",
    drivetrain: "Rear wheel drive",
    suspension: "Sport",
    brakes: "ABS",
  };

  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor="black" />
      <SafeAreaView style={styles.safeAreaTop} />

      <View style={styles.container}>
        <View style={styles.topCont}>
          <Pressable onPress={() => router.back()}>
            <Image
              source={require("../assets/images/whiteBack.png")}
              style={styles.icon}
            />
          </Pressable>
          <Ionicons
            name="heart-outline"
            size={22}
            color={theme.colors.text.inverse}
          />
        </View>

        <View style={styles.carInfoContainer}>
          <Text style={styles.carName}>{car.name}</Text>
          <Text style={styles.carModel}>{car.model}</Text>
        </View>

        <View style={styles.imageContainer}>
          <Image
            source={require("../assets/images/porcshe.png")}
            style={styles.carImage}
          />
        </View>

        <ScrollView
          style={styles.scrollContainer}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={true}
        >
          <View style={styles.specsContainer}>
            <View style={styles.specBox}>
              <Image
                source={require("../assets/images/speed.png")}
                style={styles.icon}
              />
              <Text style={styles.specLabel}>Top Speed</Text>
              <Text style={styles.specValue}>{car.topSpeed}</Text>
            </View>
            <View style={styles.specBox}>
              <Image
                source={require("../assets/images/Power.png")}
                style={styles.icon}
              />
              <Text style={styles.specLabel}>Power</Text>
              <Text style={styles.specValue}>{car.power}</Text>
            </View>
            <View style={styles.specBox}>
              <Image
                source={require("../assets/images/engine.png")}
                style={styles.icon}
              />
              <Text style={styles.specLabel}>Engine</Text>
              <Text style={styles.specValue}>{car.engine}</Text>
            </View>
            <View style={styles.specBox}>
              <Image
                source={require("../assets/images/topSpeed.png")}
                style={styles.icon}
              />
              <Text style={styles.specLabel}>0-60</Text>
              <Text style={styles.specValue}>{car.acceleration}</Text>
            </View>
          </View>

          <View style={styles.extraSpecs}>
            <View style={styles.extraBox}>
              <Text style={styles.extraTitle}>Transmission</Text>
              <Text style={styles.extraText}>{car.transmission}</Text>
              <Text style={styles.extraText}>{car.drivetrain}</Text>
            </View>
            <View style={styles.extraBox}>
              <Text style={styles.extraTitle}>Suspension</Text>
              <Text style={styles.extraText}>{car.suspension}</Text>
              <Text style={styles.extraTitle}>Braking System</Text>
              <Text style={styles.extraText}>{car.brakes}</Text>
            </View>
          </View>

          <View style={styles.otherSpecs}>
            <Text style={styles.extraTitle}>Other Specifications</Text>
            <View style={styles.bulletPoints}>
              <View style={styles.bulletPoint}>
                <View style={styles.bullet} />
                <Text style={styles.bulletText}>
                  4.0L naturally aspirated flat-six engine
                </Text>
              </View>
              <View style={styles.bulletPoint}>
                <View style={styles.bullet} />
                <Text style={styles.bulletText}>
                  518 horsepower at 8,500 rpm
                </Text>
              </View>
              <View style={styles.bulletPoint}>
                <View style={styles.bullet} />
                <Text style={styles.bulletText}>
                  Carbon fiber hood, front wings and door panels
                </Text>
              </View>
              <View style={styles.bulletPoint}>
                <View style={styles.bullet} />
                <Text style={styles.bulletText}>
                  7-speed PDK dual-clutch transmission
                </Text>
              </View>
              <View style={styles.bulletPoint}>
                <View style={styles.bullet} />
                <Text style={styles.bulletText}>
                  DRS (Drag Reduction System) in the rear wing
                </Text>
              </View>
              <View style={styles.bulletPoint}>
                <View style={styles.bullet} />
                <Text style={styles.bulletText}>
                  Nürburgring lap time of 6:49.328 minutes
                </Text>
              </View>
              <View style={styles.bulletPoint}>
                <View style={styles.bullet} />
                <Text style={styles.bulletText}>
                  Michelin Pilot Sport Cup 2 R tires
                </Text>
              </View>
              <View style={styles.bulletPoint}>
                <View style={styles.bullet} />
                <Text style={styles.bulletText}>
                  Adjustable front diffuser and rear wing
                </Text>
              </View>
              <View style={styles.bulletPoint}>
                <View style={styles.bullet} />
                <Text style={styles.bulletText}>
                  Lightweight magnesium wheels
                </Text>
              </View>
            </View>
          </View>
        </ScrollView>

        <TouchableOpacity
          onPress={() => router.push("/premiumPlan")}
          style={styles.buyButton}
        >
          <Text style={styles.buyText}>Buy now</Text>
        </TouchableOpacity>
      </View>
    </>
  );
};

export default CarDetailsScreen;

const useStyles = createThemedStyles((theme) =>
  StyleSheet.create({
    safeAreaTop: {
      flex: 0,
      backgroundColor: "black",
    },
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    topCont: {
      paddingTop: Platform.OS === "android" ? 40 : 10,
      paddingBottom: 40,
      maxHeight: Platform.OS === "android" ? 100 : 80,
      flexDirection: "row",
      justifyContent: "space-between",
      backgroundColor: "black",
      padding: theme.spacing.lg,
    },
    header: {
      flexDirection: "row",
      alignItems: "center",
      padding: theme.spacing.lg,
      backgroundColor: "black",
    },

    carInfoContainer: {
      minHeight: "25%",
      padding: theme.spacing.lg,
      paddingTop: 10,
      paddingBottom: theme.spacing.md,
      backgroundColor: "black",
    },
    carName: {
      color: theme.colors.text.inverse,
      fontSize: theme.typography.fontSize.xxxl,
      ...getFontStyle("Montserrat", "500"),
      marginBottom: theme.spacing.xxs,
    },
    carModel: {
      color: theme.colors.text.inverse,
      fontSize: theme.typography.fontSize.xl,
      opacity: 0.8,
      ...getFontStyle("Montserrat", "400"),
    },
    heartIcon: {
      position: "absolute",
      right: theme.spacing.xl,
      top: theme.spacing.xl,
      backgroundColor: "rgba(255,255,255,0.2)",
      padding: theme.spacing.sm,
      borderRadius: 20,
    },
    imageContainer: {
      position: "relative",
      alignItems: "center",
      backgroundColor: "black",
      paddingBottom: theme.spacing.xl,
    },
    carImage: {
      position: "absolute",
      top: -165,
      marginTop: theme.spacing.xl,
      width: 350,
      height: 250,
      resizeMode: "contain",
      zIndex: 10,
    },
    scrollContainer: {
      marginTop: theme.spacing.xl,
    },
    scrollContent: {
      paddingBottom: theme.spacing.xl,
    },
    specsContainer: {
      flexDirection: "row",
      justifyContent: "space-between",
      paddingHorizontal: theme.spacing.lg,
      flexWrap: "wrap",
      paddingVertical: theme.spacing.xl,
    },
    specBox: {
      flex: 1,
      justifyContent: "space-between",
      backgroundColor: theme.colors.card,
      padding: theme.spacing.md,
      borderRadius: theme.borderRadius.md,
      maxWidth: "24%",
      ...theme.shadows.sm,
    },
    specLabel: {
      fontSize: theme.typography.fontSize.xs,
      color: theme.colors.text.secondary,
      ...getFontStyle("Montserrat", "400"),
    },
    icon: {
      width: 30,
      height: 30,
      marginBottom: theme.spacing.xl,
    },
    specValue: {
      fontSize: theme.typography.fontSize.xs,
      ...getFontStyle("Montserrat", "500"),
    },
    extraSpecs: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginHorizontal: theme.spacing.lg,
      marginBottom: theme.spacing.xl,
    },
    extraBox: {
      backgroundColor: theme.colors.card,
      padding: theme.spacing.lg,
      borderRadius: theme.borderRadius.md,
      width: "49.25%",
      ...theme.shadows.sm,
    },
    extraTitle: {
      fontSize: theme.typography.fontSize.md,
      ...getFontStyle("Montserrat", "500"),
      marginBottom: theme.spacing.md,
    },
    extraText: {
      fontSize: theme.typography.fontSize.sm,
      color: theme.colors.text.secondary,
      marginBottom: theme.spacing.sm,
      ...getFontStyle("Montserrat", "400"),
    },
    otherSpecs: {
      backgroundColor: theme.colors.card,
      borderRadius: theme.borderRadius.md,
      padding: theme.spacing.lg,
      marginHorizontal: theme.spacing.lg,
      minHeight: 300,
      ...theme.shadows.sm,
    },
    buyButton: {
      backgroundColor: theme.colors.primary,
      paddingVertical: Platform.OS === "android" ? 10 : 15,
      alignItems: "center",
      borderRadius: theme.borderRadius.md,
      marginHorizontal: theme.spacing.lg,
      marginBottom: theme.spacing.xl,
    },
    buyText: {
      color: theme.colors.text.inverse,
      fontSize: theme.typography.fontSize.md,
      ...getFontStyle("Montserrat", "600"),
    },
    bulletPoints: {
      marginTop: theme.spacing.xs,
      paddingHorizontal: theme.spacing.md,
    },
    bulletPoint: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: theme.spacing.sm,
    },
    bullet: {
      width: 6,
      height: 6,
      borderRadius: 3,
      backgroundColor: theme.colors.text.primary,
      marginRight: theme.spacing.md,
    },
    bulletText: {
      fontSize: theme.typography.fontSize.sm,
      color: theme.colors.text.secondary,
      ...getFontStyle("Montserrat", "400"),
      flex: 1,
    },
  })
);
