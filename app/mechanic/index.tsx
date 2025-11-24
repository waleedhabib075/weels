import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect } from "@react-navigation/native";
import { useRouter } from "expo-router";
import React, { useCallback, useState } from "react";
import {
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
  getCurrentMechanic,
  getRepairRequests,
  logoutMechanic,
  Mechanic,
  RepairRequest,
} from "@/utils/mechanicStorage";

const GUEST_MECHANIC: Mechanic = {
  id: "guest-mechanic",
  shopName: "Technician Workspace",
  contactName: "",
  email: "technician@weels.app",
  phone: "",
  password: "",
  createdAt: new Date().toISOString(),
};

const MechanicDashboard = () => {
  const { theme } = useTheme();
  const styles = useStyles();
  const router = useRouter();

  const [mechanic, setMechanic] = useState<Mechanic>(GUEST_MECHANIC);
  const [isGuest, setIsGuest] = useState(true);
  const [acceptedJobs, setAcceptedJobs] = useState<RepairRequest[]>([]);
  const [pendingCount, setPendingCount] = useState(0);

  const loadData = useCallback(async () => {
    const currentMechanic = await getCurrentMechanic();
    const requests = await getRepairRequests();
    const pending = requests.filter((req) => req.status === "pending");
    const activeMechanic = currentMechanic ?? GUEST_MECHANIC;
    const accepted = requests.filter(
      (req) => req.mechanicId === activeMechanic.id
    );

    setMechanic(activeMechanic);
    setIsGuest(!currentMechanic);
    setAcceptedJobs(accepted);
    setPendingCount(pending.length);
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [loadData])
  );

  const handleLogout = async () => {
    if (isGuest) {
      router.replace("/home");
      return;
    }
    await logoutMechanic();
    router.replace("/home");
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.dashboardTitle}>DASHBOARD</Text>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.profileCard}
            onPress={() => router.push("/mechanic/profile")}
          >
            <View>
              <Text style={styles.subtitle}>Technician</Text>
              <Text style={styles.title}>{mechanic.shopName}</Text>
              <Text style={styles.subtitle}>{mechanic.email}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#fff" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
            <Ionicons name="log-out-outline" size={20} color="#fff" />
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Pending invites</Text>
            <Text style={styles.statValue}>{pendingCount}</Text>
            <TouchableOpacity onPress={() => router.push("/mechanic/requests")}>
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
            <TouchableOpacity onPress={() => router.push("/mechanic/requests")}>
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
                  router.push({
                    pathname: "/mechanic/jobs/[id]",
                    params: { id: job.id },
                  })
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
      backgroundColor: "#fff",
      marginTop: 30,
    },
    dashboardTitle: {
      fontSize: 30,
      ...getFontStyle("Montserrat", "700"),
      color: "#0f9336",
      textAlign: "center",
      marginBottom: 30,
    },
    scroll: {
      padding: 20,
    },
    header: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 30,
    },
    subtitle: {
      color: "#666",
      ...getFontStyle("Montserrat", "400"),
    },
    title: {
      color: "#000",
      fontSize: 24,
      ...getFontStyle("Montserrat", "700"),
    },
    profileCard: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      padding: 16,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: "#ccc",
      backgroundColor: "#f5f5f5",
      marginBottom: 16,
    },
    logoutButton: {
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
      paddingHorizontal: 12,
      paddingVertical: 8,
      backgroundColor: "#0f9336",
      borderRadius: 999,
      width: "50%",
      alignSelf: "center",
    },
    logoutText: {
      color: "#fff",
      ...getFontStyle("Montserrat", "600"),
    },
    statsRow: {
      flexDirection: "row",
      gap: 12,
      marginBottom: 20,
    },
    statCard: {
      flex: 1,
      backgroundColor: "#f9f9f9",
      borderRadius: 16,
      padding: 18,
      borderWidth: 1,
      borderColor: "#ddd",
    },
    statLabel: {
      color: "#666",
      ...getFontStyle("Montserrat", "400"),
    },
    statValue: {
      color: "#000",
      fontSize: 28,
      ...getFontStyle("Montserrat", "700"),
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
      color: "#000",
      fontSize: 18,
      ...getFontStyle("Montserrat", "600"),
    },
    sectionLink: {
      color: "#0f9336",
    },
    jobCard: {
      backgroundColor: "#f5f5f5",
      borderRadius: 16,
      padding: 16,
      borderWidth: 1,
      borderColor: "#ddd",
      marginBottom: 12,
      gap: 10,
    },
    jobCardHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    jobTitle: {
      color: "#000",
      fontSize: 16,
      ...getFontStyle("Montserrat", "600"),
    },
    jobSubtitle: {
      color: "#666",
      ...getFontStyle("Montserrat", "400"),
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
      color: "#333",
      ...getFontStyle("Montserrat", "400"),
    },
    jobAction: {
      color: "#0f9336",
      ...getFontStyle("Montserrat", "600"),
    },
    emptyCard: {
      padding: 16,
      borderRadius: 14,
      backgroundColor: "#f0f0f0",
    },
    emptyCardText: {
      color: "#666",
      ...getFontStyle("Montserrat", "400"),
    },
  })
);
