import { createThemedStyles, useTheme } from "@/hooks/useTheme";
import { getFontStyle } from "@/utils/fontHelper";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import BackButton from "./components/BackButton";

export default function RepairScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const styles = useStyles();
  const { carId, carName } = useLocalSearchParams<{
    carId: string;
    carName: string;
  }>();

  const handleServicePress = (serviceType: string) => {
    router.push({
      pathname: "/addServices",
      params: {
        carId,
        serviceType,
        carName,
      },
    });
  };

  const serviceTypes = [
    { id: "oil", name: "Oil Change", icon: "water" },
    { id: "tire", name: "Tire Rotation", icon: "git-compare" },
    { id: "brake", name: "Brake Service", icon: "warning" },
    { id: "inspection", name: "Inspection", icon: "search" },
    { id: "battery", name: "Battery Check", icon: "battery-charging" },
    { id: "custom", name: "Custom Service", icon: "build" },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <BackButton
          text="Back"
          position="bottom-left"
          onPress={() => router.push("/(tabs)/cars")}
        />
        <Text style={styles.headerTitle}>Repair & Services</Text>
        <View style={{ width: 40 }} />
      </View>

      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Select Service Type</Text>
        <Text style={styles.carName}>{carName}</Text>

        <ScrollView style={styles.servicesGrid}>
          {serviceTypes.map((service) => (
            <TouchableOpacity
              key={service.id}
              style={styles.serviceCard}
              onPress={() => handleServicePress(service.name)}
            >
              <View style={styles.serviceIcon}>
                <Ionicons
                  name={service.icon as any}
                  size={32}
                  color={theme.colors.primary}
                />
              </View>
              <Text style={styles.serviceName}>{service.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    </View>
  );
}

const useStyles = createThemedStyles((theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    header: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      padding: 16,
      backgroundColor: theme.colors.primary,
      paddingTop: 50,
    },
    backButton: {
      padding: 8,
    },
    headerTitle: {
      ...getFontStyle("h6"),
      fontWeight: "600",
      color: theme.colors.text.inverse,
      textAlign: "center",
      flex: 1,
    },
    content: {
      flex: 1,
      padding: 16,
    },
    sectionTitle: {
      ...getFontStyle("h6", "medium"),
      color: theme.colors.text.primary,
      marginBottom: 8,
    },
    carName: {
      ...getFontStyle("subtitle1"),
      color: theme.colors.text.secondary,
      marginBottom: 24,
    },
    servicesGrid: {
      flex: 1,
    },
    serviceCard: {
      backgroundColor: theme.colors.card,
      borderRadius: 12,
      padding: 16,
      marginBottom: 12,
      flexDirection: "row",
      alignItems: "center",
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.1,
      shadowRadius: 2,
      elevation: 2,
    },
    serviceIcon: {
      width: 48,
      height: 48,
      borderRadius: 24,
      backgroundColor: `${theme.colors.primary}20`,
      justifyContent: "center",
      alignItems: "center",
      marginRight: 16,
    },
    serviceName: {
      ...getFontStyle("body1"),
      color: theme.colors.text.primary,
    },
  })
);
