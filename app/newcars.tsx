import { createThemedStyles, useTheme } from "@/hooks/useTheme";
import { saveCar } from "@/utils/carStorage";
import { Ionicons } from "@expo/vector-icons";
import { RouteProp, useNavigation } from "@react-navigation/native";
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

interface NewCarsScreenProps {
  route: RouteProp<{ params: { carNumber: number } }, "params">;
}

interface CarImage {
  id: string;
  uri: string;
  description: string;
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

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      Alert.alert(
        "Permission required",
        "Sorry, we need camera roll permissions to select images."
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled && result.assets && result.assets.length > 0) {
      const newImage = {
        id: Date.now().toString(),
        uri: result.assets[0].uri,
        description: currentDescription || `Image ${images.length + 1}`,
      };
      setImages([...images, newImage]);
      setCurrentDescription("");
    }
  };

  const removeImage = (id: string) => {
    setImages(images.filter((img) => img.id !== id));
  };

  const updateImageDescription = (id: string, description: string) => {
    setImages(
      images.map((img) => (img.id === id ? { ...img, description } : img))
    );
  };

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
              <Image
                source={{ uri: images[currentImageIndex].uri }}
                style={styles.carImage}
                resizeMode="cover"
              />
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
                {images.map((_, index) => (
                  <View
                    key={index}
                    style={[
                      styles.paginationDot,
                      index === currentImageIndex && styles.paginationDotActive,
                    ]}
                  />
                ))}
              </View>
            </View>
          ) : (
            <View style={styles.placeholderContainer}>
              <Ionicons name="car-sport-outline" size={60} color="#ccc" />
              <Text style={styles.placeholderText}>No images added yet</Text>
            </View>
          )}

          <TouchableOpacity style={styles.addButton} onPress={pickImage}>
            <Ionicons name="camera" size={24} color="#fff" />
            <Text style={styles.addButtonText}>Add Photo</Text>
          </TouchableOpacity>
        </View>

        {/* Car Details Form */}
        <View style={styles.formContainer}>
          <TouchableOpacity
            style={styles.saveButton}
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
          >
            <Text style={styles.saveButtonText}>Save Car Details</Text>
          </TouchableOpacity>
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
    addButton: {
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: theme.colors.primary,
      padding: 12,
      borderRadius: 8,
    },
    addButtonText: {
      color: "#fff",
      marginLeft: 10,
      fontWeight: "600",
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
    saveButton: {
      backgroundColor: theme.colors.primary,
      padding: 16,
      borderRadius: 8,
      alignItems: "center",
      marginTop: 10,
    },
    saveButtonText: {
      color: "#fff",
      fontSize: 16,
      fontWeight: "600",
    },
  })
);
