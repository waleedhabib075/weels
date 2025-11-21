import {
  demoMechanicShops,
  getSelectedShopId,
  setActiveRepairRequestId,
  setSelectedShopId,
} from "@/utils/mechanicStorage";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import BackButton from "./components/BackButton";
import CustomBottomNavigation from "./components/customBottomNavigation";
import CustomButton from "./components/custombutton";

export default function RecommendedShops() {
  const router = useRouter();
  const [selectedShop, setSelectedShop] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      const stored = await getSelectedShopId();
      setSelectedShop(stored);
    };
    load();
  }, []);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <BackButton
        text="Back"
        position="bottom-left"
        onPress={() => router.push("/(tabs)/repair")}
      />
      <Text style={styles.header}>Mechanic Shops</Text>
      <View style={styles.box}>
        {demoMechanicShops.map((shop) => (
          <View key={shop.id} style={styles.card}>
            <View style={styles.cardHeader}>
              <View>
                <Text style={styles.name}>{shop.name}</Text>
                <Text style={styles.meta}>
                  <Ionicons name="star" size={12} color="#f5a524" />{" "}
                  {shop.rating.toFixed(1)} • {shop.distance}
                </Text>
              </View>
              <TouchableOpacity
                onPress={() =>
                  router.push({
                    pathname: "/repairStatus/[id]",
                    params: { id: shop.repairRequestId },
                  })
                }
              >
                <Text style={styles.link}>Track repair</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.tagsRow}>
              {shop.specialties.map((tag) => (
                <View key={tag} style={styles.tag}>
                  <Text style={styles.tagText}>{tag}</Text>
                </View>
              ))}
            </View>
            <View style={styles.cardButtons}>
              {selectedShop === shop.id ? (
                <CustomButton
                  title="Updates"
                  icon="notifications-outline"
                  style={styles.halfButton}
                  onPress={async () => {
                    await setActiveRepairRequestId(shop.repairRequestId);
                    router.push({
                      pathname: "/repairStatus/[id]",
                      params: { id: "active" },
                    });
                  }}
                />
              ) : (
                <CustomButton
                  title="Select"
                  icon="construct-outline"
                  style={styles.halfButton}
                  onPress={async () => {
                    await setSelectedShopId(shop.id);
                    setSelectedShop(shop.id);
                    await setActiveRepairRequestId(shop.repairRequestId);
                  }}
                />
              )}
            </View>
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
    color: "#0f9336",
  },
  box: {
    gap: 16,
  },
  card: {
    backgroundColor: "#f2f2f2",
    borderRadius: 12,
    padding: 16,
    gap: 12,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  name: {
    fontSize: 18,
    fontFamily: "Montserrat-Medium",
  },
  meta: {
    color: "#666",
    marginTop: 4,
  },
  link: {
    color: "#0f9336",
    fontWeight: "600",
  },
  tagsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  cardButtons: {
    flexDirection: "row",
    justifyContent: "center",
  },
  halfButton: {
    width: "48%",
  },

  tag: {
    backgroundColor: "#dfeee4",
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  tagText: {
    color: "#0f9336",
    fontSize: 12,
  },
});
