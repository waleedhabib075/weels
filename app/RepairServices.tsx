import { useRouter } from "expo-router";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import BackButton from "./components/BackButton";
import CustomBottomNavigation from "./components/customBottomNavigation";

export default function RepairServices() {
  const router = useRouter();

  const services = [
    "Oil Change",
    "Brake Inspection",
    "Tire Rotation",
    "Battery Replacement",
    "Engine Tune-Up",
    "Transmission Service",
  ];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <BackButton
        text="Back"
        position="bottom-left"
        onPress={() => router.push("/(tabs)/repair")}
      />
      <Text style={styles.header}>Repair Services</Text>
      <View style={styles.box}>
        {services.map((service, index) => (
          <TouchableOpacity
            key={index}
            style={styles.item}
            onPress={() => router.push("/RecommendedShops")}
          >
            <Text style={styles.itemText}>{service}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <CustomBottomNavigation />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 100,
    paddingHorizontal: 20,
    backgroundColor: "#fff",
    flexGrow: 1,
  },
  header: {
    fontSize: 24,
    fontWeight: "600",
    fontFamily: "Montserrat-SemiBold",
    marginBottom: 20,
    textAlign: "center",
  },
  box: {
    backgroundColor: "#f2f2f2",
    borderRadius: 12,
    padding: 16,
  },
  item: {
    backgroundColor: "#e5e5e5",
    padding: 14,
    borderRadius: 10,
    marginBottom: 10,
  },
  itemText: {
    fontSize: 16,
    fontFamily: "Montserrat-Regular",
  },
});
