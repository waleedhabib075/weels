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
import {
  assignRequestToMechanic,
  getCurrentMechanic,
  getRepairRequests,
  RepairRequest,
} from "@/utils/mechanicStorage";

const MechanicRequestsScreen = () => {
  const { theme } = useTheme();
  const styles = useStyles();
  const router = useRouter();

  const [mechanicId, setMechanicId] = useState<string | null>(null);
  const [requests, setRequests] = useState<RepairRequest[]>([]);

  const loadData = useCallback(async () => {
    const mechanic = await getCurrentMechanic();
    setMechanicId(mechanic?.id ?? null);
    const pending = await getRepairRequests();
    setRequests(pending);
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [loadData])
  );

  const handleAccept = async (requestId: string) => {
    if (!mechanicId) {
      Alert.alert("Sign in required", "Please login as a mechanic first.");
      router.push("/mechanic/login");
      return;
    }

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
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.title}>Repair requests</Text>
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
                <Text style={styles.acceptButtonText}>Accept job</Text>
              </TouchableOpacity>
            </View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default MechanicRequestsScreen;

const useStyles = createThemedStyles((theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: "#050505",
    },
    header: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingHorizontal: 20,
      paddingTop: 30,
      paddingBottom: 10,
    },
    title: {
      color: "#fff",
      fontSize: 20,
      fontWeight: "700",
    },
    scroll: {
      padding: 20,
      gap: 16,
    },
    requestCard: {
      backgroundColor: "#101010",
      borderRadius: 16,
      padding: 16,
      borderWidth: 1,
      borderColor: "rgba(255,255,255,0.08)",
      gap: 8,
    },
    requestHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    requestCustomer: {
      color: "#fff",
      fontSize: 16,
      fontWeight: "600",
    },
    requestVehicle: {
      color: "rgba(255,255,255,0.7)",
    },
    badge: {
      color: "#f5a524",
      backgroundColor: "rgba(245,165,36,0.15)",
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderRadius: 999,
      fontWeight: "600",
    },
    requestIssue: {
      color: "rgba(255,255,255,0.85)",
    },
    requestMeta: {
      color: "rgba(255,255,255,0.6)",
      fontSize: 13,
    },
    acceptButton: {
      marginTop: 10,
      backgroundColor: "#0f9336",
      paddingVertical: 12,
      borderRadius: theme.borderRadius.md,
      alignItems: "center",
    },
    acceptButtonText: {
      color: "#fff",
      fontWeight: "700",
      textTransform: "uppercase",
    },
    emptyState: {
      alignItems: "center",
      justifyContent: "center",
      padding: 24,
      gap: 12,
    },
    emptyTitle: {
      color: "#fff",
      fontSize: 20,
      fontWeight: "700",
    },
    emptySubtitle: {
      color: "rgba(255,255,255,0.7)",
      textAlign: "center",
    },
  })
);

