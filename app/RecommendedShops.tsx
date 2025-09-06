import { useRouter } from "expo-router";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import BackButton from "./components/BackButton";
import CustomBottomNavigation from "./components/customBottomNavigation";

export default function RecommendedShops() {
  const router = useRouter();

  const shops = [
    {
      name: "Speedy Auto Repair",
      address: "123 Main St, Cityville",
    },
    {
      name: "ProFix Mechanics",
      address: "456 Elm Street, Townsville",
    },
    {
      name: "QuickCare Auto",
      address: "789 Oak Road, Suburbia",
    },
  ];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <BackButton
        text="Back"
        position="bottom-left"
        onPress={() => router.push("/(tabs)/repair")}
      />
      <Text style={styles.header}>Recommended Repair Shops</Text>
      <View style={styles.box}>
        {shops.map((shop, index) => (
          <View key={index} style={styles.item}>
            <Text style={styles.name}>{shop.name}</Text>
            <Text style={styles.address}>{shop.address}</Text>
          </View>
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
    marginBottom: 12,
  },
  name: {
    fontSize: 18,
    fontFamily: "Montserrat-Medium",
    marginBottom: 4,
  },
  address: {
    fontSize: 14,
    fontFamily: "Montserrat-Light",
    color: "#555",
  },
});
