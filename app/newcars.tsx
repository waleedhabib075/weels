import { createThemedStyles, useTheme } from "@/hooks/useTheme";
import { saveCar } from "@/utils/carStorage";
import { Ionicons } from "@expo/vector-icons";
import { RouteProp, useNavigation } from "@react-navigation/native";
import { ResizeMode, Video } from "expo-av";
import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import BackButton from "./components/BackButton";
import CustomBottomNavigation from "./components/customBottomNavigation";
import CustomButton from "./components/custombutton";

interface NewCarsScreenProps {
  route: RouteProp<{ params: { carNumber: number } }, "params">;
}

const MAX_IMAGE_COUNT = 5;
const MAX_VIDEO_COUNT = 1;

interface CarImage {
  id: string;
  uri: string;
  description: string;
  type?: "image" | "video";
}

export default function NewCarsScreen({ route }: NewCarsScreenProps) {
  const { theme } = useTheme();
  const styles = useStyles();
  const navigation = useNavigation();
  const { carNumber } = route?.params || { carNumber: 1 };
  const [make, setMake] = useState("");
  const [model, setModel] = useState("");
  const [year, setYear] = useState("");
  const [vin, setVin] = useState("");
  const [mileage, setMileage] = useState("");
  const [asOfDate, setAsOfDate] = useState("");
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [images, setImages] = useState<CarImage[]>([]);
  const [currentDescription, setCurrentDescription] = useState("");

  const getMediaCounts = () => {
    const imageCount = images.filter((img) => img.type !== "video").length;
    const videoCount = images.filter((img) => img.type === "video").length;
    return { imageCount, videoCount };
  };

  const addMediaToGallery = (asset?: ImagePicker.ImagePickerAsset) => {
    if (!asset?.uri) return;
    setImages((prev) => {
      const mediaType: "image" | "video" =
        asset.type === "video" ? "video" : "image";
      const description =
        currentDescription ||
        `${mediaType === "video" ? "Video" : "Image"} ${prev.length + 1}`;
      const newMedia: CarImage = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        uri: asset.uri,
        description,
        type: mediaType,
      };
      const updated = [...prev, newMedia];
      setCurrentImageIndex(updated.length - 1);
      return updated;
    });
    setCurrentDescription("");
  };

  const handleMediaLibraryPermission = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      Alert.alert(
        "Permission required",
        "We need access to your media library to select photos or videos."
      );
      return false;
    }
    return true;
  };

  const pickFromGallery = async () => {
    const hasPermission = await handleMediaLibraryPermission();
    if (!hasPermission) {
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.All,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled && result.assets && result.assets.length > 0) {
      let { imageCount, videoCount } = getMediaCounts();
      let limitReached = false;

      result.assets.forEach((asset) => {
        const mediaType: "image" | "video" =
          asset.type === "video" ? "video" : "image";

        if (mediaType === "video") {
          if (videoCount >= MAX_VIDEO_COUNT) {
            limitReached = true;
            return;
          }
          videoCount += 1;
        } else {
          if (imageCount >= MAX_IMAGE_COUNT) {
            limitReached = true;
            return;
          }
          imageCount += 1;
        }

        addMediaToGallery(asset);
      });

      if (limitReached) {
        Alert.alert(
          "Media limit reached",
          `You can add up to ${MAX_IMAGE_COUNT} photos and ${MAX_VIDEO_COUNT} video per car.`
        );
      }
    }
  };

  const ensureSlotAvailable = (mediaType: "image" | "video") => {
    const { imageCount, videoCount } = getMediaCounts();
    if (mediaType === "video" && videoCount >= MAX_VIDEO_COUNT) {
      Alert.alert(
        "Video limit reached",
        `Only ${MAX_VIDEO_COUNT} video can be attached per car.`
      );
      return false;
    }

    if (mediaType === "image" && imageCount >= MAX_IMAGE_COUNT) {
      Alert.alert(
        "Photo limit reached",
        `You can add up to ${MAX_IMAGE_COUNT} photos per car.`
      );
      return false;
    }

    return true;
  };

  const ensureCameraPermission = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== "granted") {
      Alert.alert(
        "Permission required",
        "Sorry, we need camera access to take photos or videos."
      );
      return false;
    }
    return true;
  };

  const capturePhoto = async () => {
    if (!ensureSlotAvailable("image")) {
      return;
    }

    const hasPermission = await ensureCameraPermission();
    if (!hasPermission) return;

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled && result.assets && result.assets.length > 0) {
      addMediaToGallery(result.assets[0]);
    }
  };

  const recordVideo = async () => {
    if (!ensureSlotAvailable("video")) {
      return;
    }

    const cameraGranted = await ensureCameraPermission();
    if (!cameraGranted) return;

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Videos,
      videoMaxDuration: 60,
      quality: 1,
    });

    if (!result.canceled && result.assets && result.assets.length > 0) {
      addMediaToGallery(result.assets[0]);
    }
  };

  const removeImage = (id: string) => {
    setImages((prev) => {
      const updated = prev.filter((img) => img.id !== id);
      setCurrentImageIndex((prevIndex) =>
        updated.length === 0 ? 0 : Math.min(prevIndex, updated.length - 1)
      );
      return updated;
    });
  };

  const updateImageDescription = (id: string, description: string) => {
    setImages(
      images.map((img) => (img.id === id ? { ...img, description } : img))
    );
  };

  const { imageCount, videoCount } = getMediaCounts();

  return (
    <SafeAreaView style={styles.container}>
      <BackButton
        text="Back"
        position="bottom-left"
        onPress={() => router.push("/(tabs)/mycar")}
      />
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <Text style={styles.title}>Car {carNumber} Details</Text>

        {/* Car Details Form */}
        <View style={styles.formContainer}>
          <View style={styles.fieldContainer}>
            <Text style={styles.label}>Make</Text>
            <TextInput
              style={styles.input}
              value={make}
              onChangeText={setMake}
              placeholder="e.g., Toyota, Honda, Ford"
              placeholderTextColor="#aaa"
            />
          </View>

          <View style={styles.fieldContainer}>
            <Text style={styles.label}>Model</Text>
            <TextInput
              style={styles.input}
              value={model}
              onChangeText={setModel}
              placeholder="e.g., Corolla, Civic, F-150"
              placeholderTextColor="#aaa"
            />
          </View>

          <View style={styles.fieldContainer}>
            <Text style={styles.label}>Year</Text>
            <TextInput
              style={styles.input}
              value={year}
              onChangeText={setYear}
              placeholder="e.g., 2005, 2010, 2020"
              keyboardType="numeric"
              placeholderTextColor="#aaa"
            />
          </View>

          <View style={styles.fieldContainer}>
            <Text style={styles.label}>VIN</Text>
            <TextInput
              style={styles.input}
              value={vin}
              onChangeText={setVin}
              placeholder="Enter VIN"
              placeholderTextColor="#aaa"
            />
          </View>

          <View style={styles.fieldContainer}>
            <Text style={styles.label}>Current Mileage</Text>
            <View style={styles.mileageContainer}>
              <TextInput
                style={[styles.input, styles.mileageInput]}
                value={mileage}
                onChangeText={setMileage}
                placeholder="0"
                keyboardType="numeric"
                placeholderTextColor="#aaa"
              />
              <Text style={styles.mileageUnit}>miles</Text>
            </View>
          </View>

          <View style={styles.fieldContainer}>
            <Text style={styles.label}>As of Date</Text>
            <View style={styles.dateContainer}>
              <TextInput
                style={[styles.input, styles.dateInput]}
                value={asOfDate}
                onChangeText={setAsOfDate}
                placeholder="MM/DD/YYYY"
                placeholderTextColor="#aaa"
              />
              <Ionicons
                name="calendar"
                size={24}
                color="#666"
                style={styles.calendarIcon}
              />
            </View>
          </View>
        </View>

        {/* Image Carousel */}
        <View style={styles.carouselContainer}>
          {images.length > 0 ? (
            <View style={styles.imageContainer}>
              {images[currentImageIndex]?.type === "video" ? (
                <Video
                  style={styles.carImage}
                  source={{ uri: images[currentImageIndex].uri }}
                  useNativeControls
                  resizeMode={ResizeMode.COVER}
                  shouldPlay={false}
                  isLooping
                />
              ) : (
                <Image
                  source={{ uri: images[currentImageIndex].uri }}
                  style={styles.carImage}
                  resizeMode="cover"
                />
              )}
              <View style={styles.imageDescriptionContainer}>
                <TextInput
                  style={styles.imageDescription}
                  value={images[currentImageIndex].description}
                  onChangeText={(text) =>
                    updateImageDescription(images[currentImageIndex].id, text)
                  }
                  placeholder="Add description"
                  placeholderTextColor="#aaa"
                />
                <TouchableOpacity
                  onPress={() => removeImage(images[currentImageIndex].id)}
                  style={styles.deleteButton}
                >
                  <Ionicons name="trash-outline" size={20} color="#fff" />
                </TouchableOpacity>
              </View>
              <View style={styles.pagination}>
                {images.map((media, index) => (
                  <View
                    key={index}
                    style={[
                      styles.paginationDot,
                      index === currentImageIndex && styles.paginationDotActive,
                      media?.type === "video" && styles.paginationDotVideo,
                    ]}
                  />
                ))}
              </View>
            </View>
          ) : (
            <View style={styles.placeholderContainer}>
              <Ionicons name="car-sport-outline" size={60} color="#ccc" />
              <Text style={styles.placeholderText}>No media added yet</Text>
            </View>
          )}

          <View style={styles.mediaButtonsContainer}>
            <CustomButton
              title="Add from Gallery"
              onPress={pickFromGallery}
              icon="images-outline"
              style={styles.mediaButton}
            />
            <CustomButton
              title="Take Photo"
              onPress={capturePhoto}
              icon="camera-outline"
              style={styles.mediaButton}
            />
            <CustomButton
              title="Add Video"
              onPress={recordVideo}
              icon="videocam-outline"
              style={styles.mediaButton}
            />
            <View style={styles.limitInfoContainer}>
              <Text style={styles.limitInfoText}>
                Photos {imageCount}/{MAX_IMAGE_COUNT} · Video {videoCount}/
                {MAX_VIDEO_COUNT}
              </Text>
            </View>
          </View>
        </View>

        {/* Car Details Form */}
        <View style={styles.formContainer}>
          <CustomButton
            title="Save"
            style={{ marginTop: 10, width: "50%", alignSelf: "center" }}
            onPress={async () => {
              if (!make || !model || !year || !vin || !mileage || !asOfDate) {
                Alert.alert(
                  "Error",
                  "Please fill in all required fields (Make, Model, Year, VIN, Mileage, Date)"
                );
                return;
              }

              if (images.length === 0) {
                Alert.alert(
                  "Warning",
                  "No images added. Are you sure you want to continue without images?",
                  [
                    { text: "Cancel", style: "cancel" },
                    {
                      text: "Continue",
                      onPress: async () => {
                        try {
                          await saveCar({
                            make,
                            model,
                            year,
                            vin,
                            mileage,
                            date: asOfDate,
                            images: [],
                          });
                          navigation.goBack();
                        } catch (error) {
                          Alert.alert("Error", "Failed to save car details");
                        }
                      },
                    },
                  ]
                );
                return;
              }

              try {
                await saveCar({
                  make,
                  model,
                  year,
                  vin,
                  mileage,
                  date: asOfDate,
                  images,
                });
                navigation.goBack();
              } catch (error) {
                Alert.alert("Error", "Failed to save car details");
              }
            }}
            icon="save-outline"
          />
        </View>
      </ScrollView>
      <CustomBottomNavigation />
    </SafeAreaView>
  );
}

const useStyles = createThemedStyles((theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
      paddingVertical: 50,
    },
    scrollContainer: {
      padding: 20,
      paddingBottom: 100,
    },
    title: {
      fontSize: 24,
      fontWeight: "bold",
      color: theme.colors.text,
      marginBottom: 20,
      textAlign: "center",
    },
    carouselContainer: {
      marginBottom: 25,
      backgroundColor: theme.colors.card,
      borderRadius: 12,
      padding: 15,
      ...theme.shadows.small,
    },
    imageContainer: {
      borderRadius: 10,
      overflow: "hidden",
      marginBottom: 15,
    },
    carImage: {
      width: "100%",
      height: 200,
      borderRadius: 8,
    },
    imageDescriptionContainer: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: "rgba(0,0,0,0.6)",
      padding: 10,
      position: "absolute",
      bottom: 0,
      left: 0,
      right: 0,
    },
    imageDescription: {
      flex: 1,
      color: "#fff",
      fontSize: 14,
      padding: 5,
    },
    deleteButton: {
      padding: 5,
      marginLeft: 10,
    },
    pagination: {
      flexDirection: "row",
      justifyContent: "center",
      marginTop: 10,
    },
    paginationDot: {
      width: 8,
      height: 8,
      borderRadius: 4,
      backgroundColor: "#ccc",
      marginHorizontal: 4,
    },
    paginationDotActive: {
      backgroundColor: theme.colors.primary,
    },
    paginationDotVideo: {
      borderWidth: 1,
      borderColor: theme.colors.primary,
    },
    placeholderContainer: {
      height: 200,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: theme.colors.background,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: theme.colors.border,
      borderStyle: "dashed",
      marginBottom: 15,
    },
    placeholderText: {
      marginTop: 10,
      color: theme.colors.textSecondary,
    },
    mediaButtonsContainer: {
      marginTop: 10,
      alignItems: "center",
    },
    mediaButton: {
      width: "70%",
      alignSelf: "center",
      marginTop: 10,
    },
    limitInfoContainer: {
      marginTop: 12,
      alignItems: "center",
    },
    limitInfoText: {
      color: theme.colors.textSecondary,
      fontSize: 13,
    },
    formContainer: {
      backgroundColor: theme.colors.card,
      borderRadius: 12,
      padding: 20,
      ...theme.shadows.small,
    },
    fieldContainer: {
      marginBottom: 20,
    },
    label: {
      fontSize: 16,
      color: theme.colors.text,
      marginBottom: 8,
      fontWeight: "500",
    },
    input: {
      backgroundColor: theme.colors.background,
      borderWidth: 1,
      borderColor: theme.colors.border,
      borderRadius: 8,
      padding: 12,
      fontSize: 16,
      color: theme.colors.text,
    },
    mileageContainer: {
      flexDirection: "row",
      alignItems: "center",
    },
    mileageInput: {
      flex: 1,
      borderTopRightRadius: 0,
      borderBottomRightRadius: 0,
    },
    mileageUnit: {
      backgroundColor: theme.colors.background,
      padding: 12,
      borderTopRightRadius: 8,
      borderBottomRightRadius: 8,
      borderWidth: 1,
      borderLeftWidth: 0,
      borderColor: theme.colors.border,
      color: theme.colors.textSecondary,
    },
    dateContainer: {
      position: "relative",
    },
    dateInput: {
      paddingRight: 40,
    },
    calendarIcon: {
      position: "absolute",
      right: 12,
      top: 12,
    },
  })
);
