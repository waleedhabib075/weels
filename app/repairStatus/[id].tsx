import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useMemo, useState } from "react";
import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { createThemedStyles, useTheme } from "@/hooks/useTheme";
import {
  getActiveRepairRequest,
  getRepairRequestById,
  MechanicMedia,
  RepairRequest,
} from "@/utils/mechanicStorage";

const RepairStatusScreen = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { theme } = useTheme();
  const styles = useStyles();
  const router = useRouter();

  const [request, setRequest] = useState<RepairRequest | null>(null);

  useEffect(() => {
    const load = async () => {
      if (id === "active") {
        const active = await getActiveRepairRequest();
        if (active) {
          setRequest(active);
          return;
        }
        router.back();
        return;
      }

      if (!id) {
        router.back();
        return;
      }
      const repair = await getRepairRequestById(id);
      if (!repair) {
        router.back();
        return;
      }
      setRequest(repair);
    };
    load();
  }, [id, router]);

  const beforeMedia = useMemo(
    () => request?.media?.filter((item) => item.phase === "before") ?? [],
    [request?.media]
  );
  const afterMedia = useMemo(
    () => request?.media?.filter((item) => item.phase === "after") ?? [],
    [request?.media]
  );

  const renderMediaRow = (media: MechanicMedia[]) => {
    if (media.length === 0) {
      return (
        <View style={styles.emptyMedia}>
          <Ionicons name="images-outline" size={32} color="#0f9336" />
          <Text style={styles.emptyMediaText}>No updates yet</Text>
        </View>
      );
    }

    return (
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {media.map((item) => (
          <View key={item.id} style={styles.mediaCard}>
            {item.type === "video" ? (
              <View style={styles.videoBadge}>
                <Ionicons name="videocam" size={14} color="#fff" />
              </View>
            ) : null}
            <Image source={{ uri: item.uri }} style={styles.mediaImage} />
            <Text style={styles.mediaDescription} numberOfLines={2}>
              {item.description}
            </Text>
          </View>
        ))}
      </ScrollView>
    );
  };

  if (!request) {
    return null;
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={24} color="#0f9336" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Repair progress</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>{request.customerName}</Text>
          <Text style={styles.subtitle}>{request.vehicle}</Text>
          <Text style={styles.issue}>{request.issue}</Text>
          <View style={styles.metaRow}>
            {request.mileage ? (
              <Text style={styles.meta}>Mileage: {request.mileage} mi</Text>
            ) : null}
            {request.scheduledDate ? (
              <Text style={styles.meta}>
                Scheduled: {request.scheduledDate}
              </Text>
            ) : null}
          </View>
          <View style={styles.statusPill}>
            <Text style={styles.statusText}>{request.status}</Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Before repair</Text>
          {renderMediaRow(beforeMedia)}
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>After repair</Text>
          {renderMediaRow(afterMedia)}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default RepairStatusScreen;

const useStyles = createThemedStyles((theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
      top: 30,
    },
    header: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      padding: 20,
    },
    headerTitle: {
      fontSize: 20,
      color: "#0f9336",
      fontWeight: "700",
    },
    scroll: {
      padding: 20,
      gap: 16,
    },
    card: {
      backgroundColor: theme.colors.card,
      borderRadius: 16,
      padding: 16,
      ...theme.shadows.small,
      gap: 8,
    },
    sectionTitle: {
      fontSize: 18,
      fontWeight: "700",
      color: theme.colors.text,
    },
    subtitle: {
      color: theme.colors.textSecondary,
    },
    issue: {
      color: theme.colors.text,
    },
    metaRow: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 12,
    },
    meta: {
      color: theme.colors.textSecondary,
      fontSize: 13,
    },
    statusPill: {
      alignSelf: "flex-start",
      paddingHorizontal: 12,
      paddingVertical: 4,
      borderRadius: 999,
      backgroundColor: theme.colors.primary,
    },
    statusText: {
      color: theme.colors.textInverse,
      textTransform: "capitalize",
      fontWeight: "600",
    },
    emptyMedia: {
      borderWidth: 1,
      borderStyle: "dashed",
      borderColor: theme.colors.border,
      borderRadius: 12,
      padding: 24,
      alignItems: "center",
      justifyContent: "center",
      gap: 8,
    },
    emptyMediaText: {
      color: theme.colors.textSecondary,
    },
    mediaCard: {
      width: 180,
      marginRight: 12,
    },
    mediaImage: {
      width: "100%",
      height: 120,
      borderRadius: 12,
    },
    mediaDescription: {
      color: theme.colors.text,
      marginTop: 4,
      fontSize: 12,
    },
    videoBadge: {
      position: "absolute",
      zIndex: 1,
      top: 8,
      right: 8,
      backgroundColor: "rgba(0,0,0,0.6)",
      padding: 4,
      borderRadius: 999,
    },
  })
);
