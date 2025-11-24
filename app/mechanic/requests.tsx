import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect } from "@react-navigation/native";
import { useRouter } from "expo-router";
import React, { useCallback, useState } from "react";
import {
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { createThemedStyles, useTheme } from "@/hooks/useTheme";
import { getFontStyle } from "@/utils/fontHelper";
import {
  assignRequestToMechanic,
  getCurrentMechanic,
  getRepairRequests,
  RepairRequest,
} from "@/utils/mechanicStorage";
import BackButton from "../components/BackButton";

const FALLBACK_MECHANIC_ID = "guest-mechanic";

const MechanicRequestsScreen = () => {
  const { theme } = useTheme();
  const styles = useStyles();
  const router = useRouter();

  const [mechanicId, setMechanicId] = useState<string>(FALLBACK_MECHANIC_ID);
  const [requests, setRequests] = useState<RepairRequest[]>([]);

  const loadData = useCallback(async () => {
    const mechanic = await getCurrentMechanic();
    setMechanicId(mechanic?.id ?? FALLBACK_MECHANIC_ID);
    const pending = await getRepairRequests();
    setRequests(pending);
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [loadData])
  );

  const handleAccept = async (requestId: string) => {
    await assignRequestToMechanic(requestId, mechanicId);
    await loadData();
    Alert.alert(
      "Job claimed",
      "The customer will be notified that you're handling this repair."
    );
  };

  const pendingRequests = requests.filter((req) => req.status === "pending");

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        {/* <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity> */}
        <Text style={styles.title}>REPAIR REQUEST</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        {pendingRequests.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>No open requests</Text>
            <Text style={styles.emptySubtitle}>
              You're all caught up. We'll notify you when a driver selects you.
            </Text>
          </View>
        ) : (
          pendingRequests.map((request) => (
            <View key={request.id} style={styles.requestCard}>
              <View style={styles.requestHeader}>
                <View>
                  <Text style={styles.requestCustomer}>
                    {request.customerName}
                  </Text>
                  <Text style={styles.requestVehicle}>{request.vehicle}</Text>
                </View>
                <Text style={styles.badge}>Pending</Text>
              </View>
              <Text style={styles.requestIssue}>{request.issue}</Text>
              {request.mileage ? (
                <Text style={styles.requestMeta}>
                  Mileage: {request.mileage} mi
                </Text>
              ) : null}
              {request.scheduledDate ? (
                <Text style={styles.requestMeta}>
                  Target date: {request.scheduledDate}
                </Text>
              ) : null}
              <TouchableOpacity
                style={styles.acceptButton}
                onPress={() => handleAccept(request.id)}
              >
                <Ionicons name="checkmark-circle" size={20} color="#fff" />
                <Text style={styles.acceptButtonText}>Accept</Text>
              </TouchableOpacity>
            </View>
          ))
        )}
      </ScrollView>
      <BackButton
        text="Back"
        position="bottom-left"
        onPress={() => router.push("/mechanic")}
      />
    </SafeAreaView>
  );
};

export default MechanicRequestsScreen;

const useStyles = createThemedStyles((theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: "#fff",
      marginTop: 35,
    },
    header: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingHorizontal: 20,
      paddingTop: 30,
      paddingBottom: 20,
    },
    title: {
      color: "#0f9336",
      fontSize: 20,
      ...getFontStyle("Montserrat", "700"),
    },
    scroll: {
      padding: 20,
      gap: 16,
    },
    requestCard: {
      backgroundColor: "#f5f5f5",
      borderRadius: 16,
      padding: 16,
      borderWidth: 1,
      borderColor: "#ddd",
      gap: 8,
    },
    requestHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    requestCustomer: {
      color: "#000",
      alignSelf: "center",
      fontSize: 16,
      ...getFontStyle("Montserrat", "600"),
    },
    requestVehicle: {
      color: "#666",
      ...getFontStyle("Montserrat", "400"),
    },
    badge: {
      color: "#f5a524",
      backgroundColor: "rgba(245,165,36,0.15)",
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderRadius: 999,
      ...getFontStyle("Montserrat", "600"),
    },
    requestIssue: {
      color: "#333",
      ...getFontStyle("Montserrat", "400"),
    },
    requestMeta: {
      color: "#666",
      fontSize: 13,
      ...getFontStyle("Montserrat", "400"),
    },
    acceptButton: {
      marginTop: 10,
      backgroundColor: "#0f9336",
      paddingVertical: 12,
      borderRadius: theme.borderRadius.md,
      alignItems: "center",
      flexDirection: "row",
      justifyContent: "center",
      gap: 8,
      width: "50%",
      alignSelf: "center",
    },
    acceptButtonText: {
      color: "#fff",
      ...getFontStyle("Montserrat", "700"),
      textTransform: "uppercase",
    },
    emptyState: {
      alignItems: "center",
      justifyContent: "center",
      padding: 24,
      gap: 12,
    },
    emptyTitle: {
      color: "#000",
      fontSize: 20,
      ...getFontStyle("Montserrat", "700"),
      textAlign: "center",
    },
    emptySubtitle: {
      color: "#666",
      textAlign: "center",
      ...getFontStyle("Montserrat", "400"),
    },
  })
);
