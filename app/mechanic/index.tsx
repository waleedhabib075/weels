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
  getCurrentMechanic,
  getRepairRequests,
  logoutMechanic,
  RepairRequest,
} from "@/utils/mechanicStorage";

const MechanicDashboard = () => {
  const { theme } = useTheme();
  const styles = useStyles();
  const router = useRouter();

  const [mechanic, setMechanic] = useState<Awaited<
    ReturnType<typeof getCurrentMechanic>
  > | null>(null);
  const [acceptedJobs, setAcceptedJobs] = useState<RepairRequest[]>([]);
  const [pendingCount, setPendingCount] = useState(0);

  const loadData = useCallback(async () => {
    const currentMechanic = await getCurrentMechanic();
    const requests = await getRepairRequests();
    const pending = requests.filter((req) => req.status === "pending");
    const accepted =
      currentMechanic?.id
        ? requests.filter((req) => req.mechanicId === currentMechanic.id)
        : [];

    setMechanic(currentMechanic);
    setAcceptedJobs(accepted);
    setPendingCount(pending.length);
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [loadData])
  );

  const handleLogout = async () => {
    await logoutMechanic();
    router.replace("/mechanic/login");
  };

  if (!mechanic) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.emptyState}>
          <Text style={styles.emptyTitle}>Mechanic portal</Text>
          <Text style={styles.emptySubtitle}>
            Sign in to manage repair requests, share progress media, and stay in
            sync with your customers.
          </Text>
          <View style={styles.mechanicButtons}>
            <TouchableOpacity
              style={[styles.button, styles.primaryButton]}
              onPress={() => router.push("/mechanic/login")}
            >
              <Text style={styles.primaryButtonText}>Sign in</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.button, styles.secondaryButton]}
              onPress={() => router.push("/mechanic/signup")}
            >
              <Text style={styles.secondaryButtonText}>Register shop</Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
          <View>
            <Text style={styles.subtitle}>Welcome back</Text>
            <Text style={styles.title}>{mechanic.shopName}</Text>
            <Text style={styles.subtitle}>{mechanic.email}</Text>
          </View>
          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
            <Ionicons name="log-out-outline" size={20} color="#fff" />
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Pending invites</Text>
            <Text style={styles.statValue}>{pendingCount}</Text>
            <TouchableOpacity
              onPress={() => router.push("/mechanic/requests")}
            >
              <Text style={styles.statLink}>Review requests →</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Active jobs</Text>
            <Text style={styles.statValue}>{acceptedJobs.length}</Text>
            <Text style={styles.statLink}>
              {acceptedJobs.length > 0 ? "Keep customers updated" : "No jobs"}
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Assigned jobs</Text>
            <TouchableOpacity
              onPress={() => router.push("/mechanic/requests")}
            >
              <Text style={styles.sectionLink}>Find more work</Text>
            </TouchableOpacity>
          </View>

          {acceptedJobs.length === 0 ? (
            <View style={styles.emptyCard}>
              <Text style={styles.emptyCardText}>
                Accept a customer request to see it here.
              </Text>
            </View>
          ) : (
            acceptedJobs.map((job) => (
              <TouchableOpacity
                key={job.id}
                style={styles.jobCard}
                onPress={() =>
                  router.push({ pathname: "/mechanic/jobs/[id]", params: { id: job.id } })
                }
              >
                <View style={styles.jobCardHeader}>
                  <View>
                    <Text style={styles.jobTitle}>{job.customerName}</Text>
                    <Text style={styles.jobSubtitle}>{job.vehicle}</Text>
                  </View>
                  <View style={styles.statusPill}>
                    <Text style={styles.statusPillText}>{job.status}</Text>
                  </View>
                </View>
                <Text style={styles.jobIssue} numberOfLines={2}>
                  {job.issue}
                </Text>
                <Text style={styles.jobAction}>Open job →</Text>
              </TouchableOpacity>
            ))
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default MechanicDashboard;

const useStyles = createThemedStyles((theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: "#050505",
    },
    scroll: {
      padding: 20,
    },
    header: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 24,
    },
    subtitle: {
      color: "rgba(255,255,255,0.7)",
    },
    title: {
      color: "#fff",
      fontSize: 24,
      fontWeight: "700",
    },
    logoutButton: {
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
      paddingHorizontal: 12,
      paddingVertical: 8,
      backgroundColor: "rgba(255,255,255,0.1)",
      borderRadius: 999,
    },
    logoutText: {
      color: "#fff",
    },
    statsRow: {
      flexDirection: "row",
      gap: 12,
      marginBottom: 20,
    },
    statCard: {
      flex: 1,
      backgroundColor: "#111",
      borderRadius: 16,
      padding: 18,
      borderWidth: 1,
      borderColor: "rgba(255,255,255,0.08)",
    },
    statLabel: {
      color: "rgba(255,255,255,0.7)",
    },
    statValue: {
      color: "#fff",
      fontSize: 28,
      fontWeight: "700",
      marginVertical: 4,
    },
    statLink: {
      color: "#0f9336",
      fontSize: 13,
      marginTop: 6,
    },
    section: {
      marginTop: 10,
    },
    sectionHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 12,
    },
    sectionTitle: {
      color: "#fff",
      fontSize: 18,
      fontWeight: "600",
    },
    sectionLink: {
      color: "#0f9336",
    },
    jobCard: {
      backgroundColor: "#101010",
      borderRadius: 16,
      padding: 16,
      borderWidth: 1,
      borderColor: "rgba(255,255,255,0.08)",
      marginBottom: 12,
      gap: 10,
    },
    jobCardHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    jobTitle: {
      color: "#fff",
      fontSize: 16,
      fontWeight: "600",
    },
    jobSubtitle: {
      color: "rgba(255,255,255,0.7)",
    },
    statusPill: {
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderRadius: 999,
      backgroundColor: "rgba(15,147,54,0.2)",
    },
    statusPillText: {
      color: "#0f9336",
      textTransform: "capitalize",
      fontSize: 12,
      fontWeight: "600",
    },
    jobIssue: {
      color: "rgba(255,255,255,0.8)",
    },
    jobAction: {
      color: "#0f9336",
      fontWeight: "600",
    },
    emptyState: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      padding: 24,
      gap: 16,
    },
    emptyTitle: {
      color: "#fff",
      fontSize: 24,
      fontWeight: "700",
    },
    emptySubtitle: {
      color: "rgba(255,255,255,0.8)",
      textAlign: "center",
    },
    mechanicButtons: {
      flexDirection: "row",
      gap: 12,
    },
    button: {
      flex: 1,
      paddingVertical: 14,
      borderRadius: 12,
      alignItems: "center",
    },
    primaryButton: {
      backgroundColor: "#0f9336",
    },
    primaryButtonText: {
      color: "#fff",
      fontWeight: "700",
    },
    secondaryButton: {
      borderWidth: 1,
      borderColor: "rgba(255,255,255,0.4)",
    },
    secondaryButtonText: {
      color: "#fff",
      fontWeight: "600",
    },
    emptyCard: {
      padding: 16,
      borderRadius: 14,
      backgroundColor: "rgba(255,255,255,0.05)",
    },
    emptyCardText: {
      color: "rgba(255,255,255,0.7)",
    },
  })
);

