import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Image,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ActivityIndicator,
} from "react-native";
import { createThemedStyles, useTheme } from "../hooks/useTheme";
import { getCarById } from "../utils/carStorage";
import { getFontStyle } from "@/utils/fontHelper";

interface CarImage {
  id: string;
  uri: string;
  description: string;
}

interface Car {
  id: string;
  vin: string;
  mileage: string;
  date: string;
  images: CarImage[];
  notes?: string;
  make?: string;
  model?: string;
  year?: string;
}

const SavedCarDetailsScreen = () => {
  const { theme } = useTheme();
  const styles = useStyles();
  const router = useRouter();
  const { carId } = useLocalSearchParams<{ carId: string }>();
  
  const [car, setCar] = useState<Car | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCar = async () => {
      try {
        if (carId) {
          const carData = await getCarById(carId);
          if (carData) {
            setCar(carData);
          } else {
            console.error('Car not found');
            router.back();
          }
        }
      } catch (error) {
        console.error('Error loading car:', error);
        router.back();
      } finally {
        setLoading(false);
      }
    };

    loadCar();
  }, [carId]);

  if (loading || !car) {
    return (
      <View style={[styles.container, styles.loadingContainer]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={theme.colors.text.inverse} />
        </Pressable>
        <Text style={styles.headerTitle}>Car Details</Text>
        <View style={styles.headerRight}>
          <TouchableOpacity
            onPress={() => router.push({
              pathname: "/mycars/edit",
              params: { carId }
            } as any)}
          >
            <Ionicons name="create-outline" size={22} color={theme.colors.text.inverse} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.scrollView}>
        {/* Car Image */}
        <View style={styles.imageContainer}>
          {car.images && car.images.length > 0 ? (
            <Image
              source={{ uri: car.images[0].uri }}
              style={styles.carImage}
              resizeMode="cover"
            />
          ) : (
            <View style={styles.imagePlaceholder}>
              <Ionicons name="car-sport" size={60} color={theme.colors.text.secondary} />
            </View>
          )}
        </View>

        {/* Car Info */}
        <View style={styles.section}>
          <Text style={styles.carName}>{car.make || "Car"} {car.model || ""}</Text>

          <View style={styles.infoRow}>
            <Ionicons name="speedometer" size={18} color={theme.colors.primary} />
            <Text style={styles.infoText}>
              Mileage: {car.mileage} mi
            </Text>
          </View>

          {car.year && (
            <View style={styles.infoRow}>
              <Ionicons name="calendar" size={18} color={theme.colors.primary} />
              <Text style={styles.infoText}>
                Year: {car.year}
              </Text>
            </View>
          )}

          <View style={styles.infoRow}>
            <Ionicons name="document-text" size={18} color={theme.colors.primary} />
            <Text style={styles.infoText}>
              VIN: {car.vin}
            </Text>
          </View>

          <View style={styles.infoRow}>
            <Ionicons name="calendar" size={18} color={theme.colors.primary} />
            <Text style={styles.infoText}>
              Added: {new Date(car.date).toLocaleDateString()}
            </Text>
          </View>
        </View>

        {/* Notes Section */}
        {car.notes && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Notes</Text>
            <Text style={styles.notesText}>{car.notes}</Text>
          </View>
        )}

        {/* Images Gallery */}
        {car.images && car.images.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Photos</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.imagesScroll}
            >
              {car.images.map((image, index) => (
                <View key={image.id} style={styles.thumbnailContainer}>
                  <Image
                    source={{ uri: image.uri }}
                    style={styles.thumbnailImage}
                    resizeMode="cover"
                  />
                  {image.description && (
                    <Text style={styles.imageDescription} numberOfLines={1}>
                      {image.description}
                    </Text>
                  )}
                </View>
              ))}
            </ScrollView>
          </View>
        )}

        {/* Service History */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Service History</Text>
          <Text style={styles.emptyText}>No service history recorded yet.</Text>
          <TouchableOpacity
            style={styles.addServiceButton}
            onPress={() => router.push({
            pathname: "/addService" as any,
            params: { carId }
          } as any)}
          >
            <Ionicons name="add" size={20} color={theme.colors.primary} />
            <Text style={styles.addServiceText}>Add Service Record</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

export default SavedCarDetailsScreen;

const useStyles = createThemedStyles((theme) => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'space-between' as const,
    padding: 16,
    backgroundColor: theme.colors.primary,
    paddingTop: Platform.OS === 'ios' ? 50 : 16,
  },
  headerTitle: {
    color: theme.colors.text.inverse,
    fontSize: 18,
    fontWeight: '600',
  },
  backButton: {
    padding: 8,
  },
  headerRight: {
    width: 40,
    alignItems: 'flex-end' as const,
  },
  scrollView: {
    flex: 1,
  },
  imageContainer: {
    height: 250,
    backgroundColor: theme.colors.card,
  },
  carImage: {
    width: '100%',
    height: '100%',
  },
  imagePlaceholder: {
    width: '100%',
    height: '100%',
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
    backgroundColor: theme.colors.card,
  },
  section: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  carName: {
    fontSize: 24,
    fontWeight: 'bold' as const,
    color: theme.colors.text.primary,
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    marginBottom: 12,
  },
  infoText: {
    marginLeft: 8,
    color: theme.colors.text.primary,
    fontSize: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold' as const,
    color: theme.colors.text.primary,
    marginBottom: 12,
  },
  notesText: {
    color: theme.colors.text.primary,
    fontSize: 16,
    lineHeight: 22,
  },
  imagesScroll: {
    marginTop: 8,
  },
  thumbnailContainer: {
    width: 120,
    marginRight: 12,
  },
  thumbnailImage: {
    width: 120,
    height: 90,
    borderRadius: 8,
  },
  imageDescription: {
    marginTop: 4,
    color: theme.colors.text.secondary,
    fontSize: 12,
  },
  emptyText: {
    color: theme.colors.text.secondary,
    fontStyle: 'italic' as const,
    marginBottom: 12,
  },
  addServiceButton: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    padding: 12,
    borderWidth: 1,
    borderColor: theme.colors.primary,
    borderRadius: 8,
    marginTop: 8,
  },
  addServiceText: {
    color: theme.colors.primary,
    marginLeft: 8,
    fontWeight: '500' as const,
  },
  carModel: {
    color: theme.colors.text.inverse,
    fontSize: 16,
    opacity: 0.8,
  },
  bulletPoints: {
    marginTop: 8,
  },
  bulletPoint: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    marginBottom: 8,
  },
  bullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: theme.colors.text.primary,
    marginRight: 12,
  },
  bulletText: {
    fontSize: 14,
    color: theme.colors.text.secondary,
    flex: 1,
  },
  buyButton: {
    backgroundColor: theme.colors.primary,
    padding: 16,
    borderRadius: 8,
    alignItems: 'center' as const,
    margin: 16,
  },
  buyText: {
    color: theme.colors.text.inverse,
    fontSize: 16,
    fontWeight: '600' as const,
  },
}));
    