import { Ionicons } from "@expo/vector-icons";
import { ResizeMode, Video } from "expo-av";
import * as ImagePicker from "expo-image-picker";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useMemo, useState } from "react";
import {
  Alert,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { createThemedStyles, useTheme } from "@/hooks/useTheme";
import { getFontStyle } from "@/utils/fontHelper";
import BackButton from "../../components/BackButton";
import {
  addMechanicMedia,
  getCurrentMechanic,
  getRepairRequestById,
  RepairRequest,
  updateRequestStatus,
} from "@/utils/mechanicStorage";

type Phase = "before" | "after";

const MechanicJobDetailScreen = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { theme } = useTheme();
  const styles = useStyles();

  const [request, setRequest] = useState<RepairRequest | null>(null);
  const [loading, setLoading] = useState(true);
  const [phase, setPhase] = useState<Phase>("before");
  const [currentMediaIndex, setCurrentMediaIndex] = useState(0);

  useEffect(() => {
    const load = async () => {
      if (!id) return;
      const mechanic = await getCurrentMechanic();
      const repair = await getRepairRequestById(id);
      if (!repair) {
        Alert.alert("Not found", "This repair request no longer exists.");
        router.back();
        return;
      }

      if (mechanic && repair.mechanicId && mechanic.id !== repair.mechanicId) {
        Alert.alert(
          "Access denied",
          "This request is assigned to another mechanic."
        );
        router.back();
        return;
      }

      setRequest(repair);
      setLoading(false);
    };

    load();
  }, [id, router]);

  const filteredMedia = useMemo(() => {
    return request?.media?.filter((item) => item.phase === phase) ?? [];
  }, [request?.media, phase]);

  useEffect(() => {
    setCurrentMediaIndex(0);
  }, [phase, filteredMedia.length]);

  const withPermissions = async (
    type: "camera" | "library"
  ): Promise<boolean> => {
    if (type === "camera") {
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      if (status !== "granted") {
        Alert.alert(
          "Permission required",
          "Camera access is needed to capture parts."
        );
        return false;
      }
      return true;
    }
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      Alert.alert(
        "Permission required",
        "Media library access is needed to select files."
      );
      return false;
    }
    return true;
  };

  const handleAddMedia = async (asset: ImagePicker.ImagePickerAsset) => {
    if (!request || !asset.uri) return;
    const type = asset.type === "video" ? "video" : "image";
    const saved = await addMechanicMedia(request.id, {
      uri: asset.uri,
      type,
      description:
        phase === "before" ? "Existing part condition" : "New installation",
      phase,
    });

    if (!saved) return;

    setRequest((prev) =>
      prev
        ? {
            ...prev,
            media: [...(prev.media || []), saved],
          }
        : prev
    );
  };

  const handlePickFromGallery = async () => {
    if (!(await withPermissions("library"))) return;
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.All,
      quality: 1,
    });

    if (!result.canceled && result.assets?.length) {
      await handleAddMedia(result.assets[0]);
    }
  };

  const handleCapturePhoto = async () => {
    if (!(await withPermissions("camera"))) return;
    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });
    if (!result.canceled && result.assets?.length) {
      await handleAddMedia(result.assets[0]);
    }
  };

  const handleCaptureVideo = async () => {
    if (!(await withPermissions("camera"))) return;
    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Videos,
      quality: 1,
      videoMaxDuration: 90,
    });
    if (!result.canceled && result.assets?.length) {
      await handleAddMedia(result.assets[0]);
    }
  };

  const advanceStatus = async () => {
    if (!request) return;
    const nextStatus =
      request.status === "accepted"
        ? "in_progress"
        : request.status === "in_progress"
          ? "completed"
          : "completed";
    const updated = await updateRequestStatus(request.id, nextStatus);
    setRequest(updated);
    Alert.alert("Status updated", `Job marked as ${nextStatus}.`);
  };

  if (loading || !request) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingState}>
          <Text style={styles.loadingText}>Loading job details...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="chevron-back" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.title}>JOB DETAILS</Text>
          <View style={{ width: 24 }} />
        </View>

        <View style={styles.jobCard}>
          <Text style={styles.jobCustomer}>{request.customerName}</Text>
          <Text style={styles.jobVehicle}>{request.vehicle}</Text>
          <Text style={styles.jobIssue}>{request.issue}</Text>
          <View style={styles.jobMetaRow}>
            {request.mileage ? (
              <Text style={styles.jobMeta}>Mileage: {request.mileage} mi</Text>
            ) : null}
            {request.scheduledDate ? (
              <Text style={styles.jobMeta}>
                Target date: {request.scheduledDate}
              </Text>
            ) : null}
          </View>
          <View style={styles.statusRow}>
            <Text style={styles.statusLabel}>Status</Text>
            <Text style={styles.statusValue}>{request.status}</Text>
          </View>
          {request.status !== "completed" && (
            <TouchableOpacity
              style={styles.advanceButton}
              onPress={advanceStatus}
            >
              <Ionicons name="play" size={20} color="#fff" />
              <Text style={styles.advanceButtonText}>
                {request.status === "accepted" ? "Start" : "Complete"}
              </Text>
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.phaseSwitch}>
          <TouchableOpacity
            style={[
              styles.phaseButton,
              phase === "before" && styles.phaseButtonActive,
            ]}
            onPress={() => setPhase("before")}
          >
            <Text
              style={[
                styles.phaseButtonText,
                phase === "before" && styles.phaseButtonTextActive,
              ]}
            >
              Parts
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.phaseButton,
              phase === "after" && styles.phaseButtonActive,
            ]}
            onPress={() => setPhase("after")}
          >
            <Text
              style={[
                styles.phaseButtonText,
                phase === "after" && styles.phaseButtonTextActive,
              ]}
            >
              Install
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.mediaContainer}>
          {filteredMedia.length > 0 ? (
            <View style={styles.viewer}>
              {filteredMedia[currentMediaIndex]?.type === "video" ? (
                <Video
                  style={styles.media}
                  source={{ uri: filteredMedia[currentMediaIndex].uri }}
                  useNativeControls
                  resizeMode={ResizeMode.COVER}
                />
              ) : (
                <Image
                  source={{ uri: filteredMedia[currentMediaIndex].uri }}
                  style={styles.media}
                  resizeMode="cover"
                />
              )}
              <Text style={styles.mediaDescription}>
                {filteredMedia[currentMediaIndex]?.description}
              </Text>
              <View style={styles.pagination}>
                {filteredMedia.map((_, index) => (
                  <View
                    key={index}
                    style={[
                      styles.dot,
                      index === currentMediaIndex && styles.dotActive,
                    ]}
                  />
                ))}
              </View>
            </View>
          ) : (
            <View style={styles.placeholder}>
              <Ionicons
                name="construct"
                size={36}
                color="rgba(255,255,255,0.3)"
              />
              <Text style={styles.placeholderText}>
                No media for this phase yet
              </Text>
            </View>
          )}

          <View style={styles.mediaButtons}>
            <TouchableOpacity
              style={styles.mediaButton}
              onPress={handlePickFromGallery}
            >
              <Ionicons name="images-outline" size={20} color="BLACK" />
              <Text style={styles.mediaButtonText}>Gallery</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.mediaButton}
              onPress={handleCapturePhoto}
            >
              <Ionicons name="camera-outline" size={20} color="BLACK" />
              <Text style={styles.mediaButtonText}>Photo</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.mediaButton}
              onPress={handleCaptureVideo}
            >
              <Ionicons name="videocam-outline" size={20} color="BLACK" />
              <Text style={styles.mediaButtonText}>Video</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
      <BackButton
        text="Back"
        position="bottom-left"
        onPress={() => router.push("/mechanic")}
      />
    </SafeAreaView>
  );
};

export default MechanicJobDetailScreen;

const useStyles = createThemedStyles((theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: "#fff",
      marginTop: 35,
    },
    scroll: {
      paddingBottom: 40,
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
    jobCard: {
      backgroundColor: "#f5f5f5",
      marginHorizontal: 20,
      marginBottom: 16,
      padding: 20,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: "#ddd",
      gap: 8,
    },
    jobCustomer: {
      color: "#000",
      alignSelf: "center",
      fontSize: 18,
      ...getFontStyle("Montserrat", "700"),
    },
    jobVehicle: {
      color: "#666",
      ...getFontStyle("Montserrat", "400"),
    },
    jobIssue: {
      color: "#333",
      marginTop: 6,
      ...getFontStyle("Montserrat", "400"),
    },
    jobMetaRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginTop: 6,
    },
    jobMeta: {
      color: "#666",
      fontSize: 13,
      ...getFontStyle("Montserrat", "400"),
    },
    statusRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginTop: 12,
    },
    statusLabel: {
      color: "#666",
      ...getFontStyle("Montserrat", "400"),
    },
    statusValue: {
      color: "#0f9336",
      fontWeight: "600",
      textTransform: "capitalize",
    },
    advanceButton: {
      marginTop: 12,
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
    advanceButtonText: {
      color: "#fff",
      ...getFontStyle("Montserrat", "700"),
      textTransform: "uppercase",
    },
    phaseSwitch: {
      flexDirection: "row",
      backgroundColor: "#f0f0f0",
      marginHorizontal: 20,
      borderRadius: 999,
      padding: 4,
      marginBottom: 12,
    },
    phaseButton: {
      flex: 1,
      alignItems: "center",
      paddingVertical: 10,
      borderRadius: 999,
    },
    phaseButtonActive: {
      backgroundColor: "#0f9336",
    },
    phaseButtonText: {
      color: "#666",
      ...getFontStyle("Montserrat", "600"),
    },
    phaseButtonTextActive: {
      color: "#fff",
    },
    mediaContainer: {
      marginHorizontal: 20,
    },
    viewer: {
      backgroundColor: "#f5f5f5",
      borderRadius: 16,
      padding: 12,
      borderWidth: 1,
      borderColor: "#ddd",
    },
    media: {
      width: "100%",
      height: 220,
      borderRadius: 12,
      backgroundColor: "#000",
    },
    mediaDescription: {
      marginTop: 8,
      color: "#333",
      textAlign: "center",
      ...getFontStyle("Montserrat", "400"),
    },
    pagination: {
      flexDirection: "row",
      justifyContent: "center",
      marginTop: 8,
      gap: 6,
    },
    dot: {
      width: 8,
      height: 8,
      borderRadius: 999,
      backgroundColor: "rgba(255,255,255,0.3)",
    },
    dotActive: {
      backgroundColor: "#0f9336",
    },
    placeholder: {
      height: 220,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: "rgba(255,255,255,0.15)",
      alignItems: "center",
      justifyContent: "center",
      gap: 8,
    },
    placeholderText: {
      color: "#666",
      ...getFontStyle("Montserrat", "400"),
    },
    mediaButtons: {
      marginTop: 14,
      gap: 10,
    },
    mediaButton: {
      flexDirection: "row",
      alignItems: "center",
      gap: 10,
      backgroundColor: "#f0f0f0",
      paddingVertical: 12,
      paddingHorizontal: 16,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: "#ddd",
      width: "50%",
      alignSelf: "center",
    },
    mediaButtonText: {
      color: "#000",
      ...getFontStyle("Montserrat", "600"),
    },
    loadingState: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
    },
    loadingText: {
      color: "#000",
      ...getFontStyle("Montserrat", "400"),
    },
  })
);
