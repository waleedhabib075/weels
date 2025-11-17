import ServiceStats from "@/components/ServiceStats";
import { getFontStyle } from "@/utils/fontHelper";
import {
  deleteService,
  getServices,
  Service,
  ServiceType,
} from "@/utils/serviceStorage";
import { Ionicons } from "@expo/vector-icons";
import { Picker } from "@react-native-picker/picker";
import { ResizeMode, Video } from "expo-av";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { createThemedStyles, useTheme } from "../hooks/useTheme";
import { getCarById } from "../utils/carStorage";
import BackButton from "./components/BackButton";

interface CarImage {
  id: string;
  uri: string;
  description: string;
  type?: "image" | "video";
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
  const [services, setServices] = useState<Service[]>([]);
  const [filteredServices, setFilteredServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<ServiceType | "all">("all");
  const [sortBy, setSortBy] = useState<"date" | "mileage" | "cost">("date");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

  // Get refresh param from URL if it exists
  const { refresh } = useLocalSearchParams<{ refresh?: string }>();

  const filterAndSortServices = (servicesToFilter: Service[]) => {
    return servicesToFilter
      .filter((service) => filter === "all" || service.serviceType === filter)
      .sort((a, b) => {
        let comparison = 0;
        switch (sortBy) {
          case "date":
            comparison =
              new Date(a.date).getTime() - new Date(b.date).getTime();
            break;
          case "mileage":
            comparison = parseInt(a.mileage) - parseInt(b.mileage);
            break;
          case "cost":
            comparison = parseFloat(a.cost) - parseFloat(b.cost);
            break;
        }
        return sortOrder === "asc" ? comparison : -comparison;
      });
  };

  const calculateNextService = () => {
    if (services.length === 0) return null;

    const sortedByDate = [...services].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );

    const lastService = sortedByDate[0];
    const lastMileage = parseInt(lastService.mileage) || 0;
    const nextServiceMileage = lastMileage + 5000; // 5000 miles between services
    const currentMileage = parseInt(car?.mileage || "0") || 0;
    const milesRemaining = nextServiceMileage - currentMileage;

    return {
      milesRemaining,
      nextServiceMileage,
      isDue: milesRemaining <= 0,
      lastServiceDate: new Date(lastService.date).toLocaleDateString(),
    };
  };

  const calculateServiceStats = () => {
    if (services.length === 0) {
      return {
        totalSpent: 0,
        lastService: "N/A",
        nextService: "N/A",
        serviceCount: 0,
      };
    }

    const totalSpent = services.reduce(
      (sum, service) => sum + parseFloat(service.cost || "0"),
      0
    );
    const sortedByDate = [...services].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );

    const lastService = sortedByDate[0];
    const lastServiceDate = new Date(lastService.date).toLocaleDateString();

    // Calculate next service
    const nextServiceInfo = calculateNextService();
    const nextService = nextServiceInfo
      ? nextServiceInfo.isDue
        ? "Due Now"
        : `in ${nextServiceInfo.milesRemaining} mi`
      : "N/A";

    return {
      totalSpent,
      lastService: lastServiceDate,
      nextService,
      serviceCount: services.length,
    };
  };

  const loadServices = async () => {
    if (!carId) return;
    try {
      const carServices = await getServices(carId);
      setServices(carServices);
      setFilteredServices(filterAndSortServices(carServices));
    } catch (error) {
      console.error("Error loading services:", error);
    }
  };

  useEffect(() => {
    if (services.length > 0) {
      setFilteredServices(filterAndSortServices(services));
    }
  }, [filter, sortBy, sortOrder]);

  const handleAddService = () => {
    if (!carId) {
      console.error("No car ID available");
      Alert.alert("Error", "No car selected");
      return;
    }

    // Ensure carId is a string when passing it
    const carIdString = carId.toString();

    router.push({
      pathname: "/addServices",
      params: {
        carId: carIdString,
      },
    });
  };

  const handleEditService = (service: Service) => {
    router.push({
      pathname: "/addServices",
      params: {
        carId: carId || "",
        serviceId: service.id,
        service: JSON.stringify(service),
      },
    });
  };

  const handleDeleteService = async (serviceId: string) => {
    try {
      await deleteService(serviceId);
      // Refresh the services list
      loadServices();
      // Show success message
      Alert.alert("Success", "Service record deleted successfully");
    } catch (error) {
      console.error("Error deleting service:", error);
      Alert.alert("Error", "Failed to delete service. Please try again.");
    }
  };

  const confirmDelete = (serviceId: string) => {
    Alert.alert(
      "Delete Service",
      "Are you sure you want to delete this service record?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => handleDeleteService(serviceId),
        },
      ]
    );
  };

  useEffect(() => {
    const loadCarAndServices = async () => {
      try {
        if (carId) {
          // Load car data
          const carData = await getCarById(carId);
          if (!carData) {
            console.error("Car not found");
            router.back();
            return;
          }
          setCar(carData);

          // Load services for this car
          await loadServices();
        }
      } catch (error) {
        console.error("Error loading data:", error);
      } finally {
        setLoading(false);
      }
    };

    loadCarAndServices();
  }, [carId, refresh]); // Add refresh to dependencies

  if (loading || !car) {
    return (
      <View style={[styles.container, styles.loadingContainer]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  const renderServiceItem = (service: Service) => {
    const formattedDate = new Date(service.date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });

    return (
      <View key={service.id} style={styles.serviceCard}>
        <View style={styles.serviceHeader}>
          <Text
            style={styles.serviceName}
            numberOfLines={1}
            ellipsizeMode="tail"
          >
            {service.name}
          </Text>
          <Text style={styles.serviceCost}>
            ${parseFloat(service.cost).toFixed(2)}
          </Text>
        </View>

        <View style={styles.serviceDetails}>
          <View style={styles.detailRow}>
            <Ionicons
              name="calendar"
              size={16}
              color={theme.colors.text.secondary}
              style={styles.detailIcon}
            />
            <Text style={styles.serviceText}>{formattedDate}</Text>
          </View>

          <View style={styles.detailRow}>
            <Ionicons
              name="speedometer"
              size={16}
              color={theme.colors.text.secondary}
              style={styles.detailIcon}
            />
            <Text style={styles.serviceText}>
              {parseInt(service.mileage).toLocaleString()} mi
            </Text>
          </View>

          {service.notes ? (
            <View style={styles.notesContainer}>
              <Ionicons
                name="document-text"
                size={16}
                color={theme.colors.text.secondary}
                style={styles.detailIcon}
              />
              <Text
                style={[styles.serviceText, styles.serviceNotes]}
                numberOfLines={2}
                ellipsizeMode="tail"
              >
                {service.notes}
              </Text>
            </View>
          ) : null}
        </View>

        <View style={styles.serviceActions}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => handleEditService(service)}
          >
            <Ionicons
              name="create-outline"
              size={18}
              color={theme.colors.primary}
            />
            <Text style={[styles.actionText, { color: theme.colors.primary }]}>
              Edit
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionButton, styles.deleteButton]}
            onPress={() => confirmDelete(service.id)}
          >
            <Ionicons
              name="trash-outline"
              size={18}
              color={theme.colors.error}
            />
            <Text style={[styles.actionText, { color: theme.colors.error }]}>
              Delete
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle={Platform.OS === "ios" ? "dark-content" : "light-content"}
      />
      {/* Header */}
      <View style={styles.header}>
        <BackButton
          text="Back"
          position="bottom-left"
          onPress={() => router.push("/(tabs)/cars")}
        />
        <Text style={styles.headerTitle}>CAR DETAILS</Text>
        <TouchableOpacity
          onPress={() => router.push("/addServices")}
          style={styles.addButton}
        >
          <Ionicons name="add" size={20} color={theme.colors.text.inverse} />
        </TouchableOpacity>
        <View style={styles.headerRight}>
          <TouchableOpacity
            onPress={() =>
              router.push({
                pathname: "/mycars/edit",
                params: { carId },
              } as any)
            }
          >
            <Ionicons
              name="create-outline"
              size={22}
              color={theme.colors.text.inverse}
            />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Car Image */}
        <View style={styles.imageContainer}>
          {car.images && car.images.length > 0 ? (
            car.images[0]?.type === "video" ? (
              <Video
                source={{ uri: car.images[0].uri }}
                style={styles.carImage}
                resizeMode={ResizeMode.COVER}
                useNativeControls
                shouldPlay={false}
                isLooping
              />
            ) : (
              <Image
                source={{ uri: car.images[0].uri }}
                style={styles.carImage}
                resizeMode="cover"
              />
            )
          ) : (
            <View style={styles.imagePlaceholder}>
              <Ionicons
                name="car-sport"
                size={60}
                color={theme.colors.text.secondary}
              />
            </View>
          )}
        </View>

        {/* Car Info */}
        <View style={styles.section}>
          <Text style={styles.carName}>
            {car.make || "Car"} {car.model || ""}
          </Text>

          <View style={styles.infoRow}>
            <Ionicons
              name="speedometer"
              size={18}
              color={theme.colors.primary}
            />
            <Text style={styles.infoText}>Mileage: {car.mileage} mi</Text>
          </View>

          {car.year && (
            <View style={styles.infoRow}>
              <Ionicons
                name="calendar"
                size={18}
                color={theme.colors.primary}
              />
              <Text style={styles.infoText}>Year: {car.year}</Text>
            </View>
          )}

          <View style={styles.infoRow}>
            <Ionicons
              name="document-text"
              size={18}
              color={theme.colors.primary}
            />
            <Text style={styles.infoText}>VIN: {car.vin}</Text>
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
                  {image.type === "video" ? (
                    <Video
                      source={{ uri: image.uri }}
                      style={styles.thumbnailImage}
                      resizeMode={ResizeMode.COVER}
                      useNativeControls
                      shouldPlay={false}
                    />
                  ) : (
                    <Image
                      source={{ uri: image.uri }}
                      style={styles.thumbnailImage}
                      resizeMode="cover"
                    />
                  )}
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

        {/* Service Statistics */}
        <View style={styles.section}>
          <ServiceStats {...calculateServiceStats()} />
        </View>

        {/* Service History Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Service History</Text>
            <TouchableOpacity
              style={styles.addServiceButton}
              onPress={handleAddService}
            >
              <Ionicons name="add" size={20} color={theme.colors.primary} />
              <Text style={styles.addButtonText}>Add Record</Text>
            </TouchableOpacity>
          </View>

          {/* Filter and Sort Controls */}
          <View style={styles.filterContainer}>
            <View style={styles.pickerContainer}>
              <Picker
                selectedValue={filter}
                onValueChange={(value) =>
                  setFilter(value as ServiceType | "all")
                }
                style={styles.picker}
                dropdownIconColor={theme.colors.text.primary}
              >
                <Picker.Item label="All Services" value="all" />
                <Picker.Item label="Oil Change" value="oil" />
                <Picker.Item label="Tire Rotation" value="tire" />
                <Picker.Item label="Brake Service" value="brake" />
                <Picker.Item label="Inspection" value="inspection" />
                <Picker.Item label="Battery Check" value="battery" />
                <Picker.Item label="Custom" value="custom" />
              </Picker>
            </View>

            <View style={styles.sortContainer}>
              <Picker
                selectedValue={`${sortBy}-${sortOrder}`}
                onValueChange={(value) => {
                  const [newSortBy, newSortOrder] = value.split("-") as [
                    "date" | "mileage" | "cost",
                    "asc" | "desc"
                  ];
                  setSortBy(newSortBy);
                  setSortOrder(newSortOrder);
                }}
                style={styles.picker}
                dropdownIconColor={theme.colors.text.primary}
              >
                <Picker.Item label="Date (Newest First)" value="date-desc" />
                <Picker.Item label="Date (Oldest First)" value="date-asc" />
                <Picker.Item
                  label="Mileage (High to Low)"
                  value="mileage-desc"
                />
                <Picker.Item
                  label="Mileage (Low to High)"
                  value="mileage-asc"
                />
                <Picker.Item label="Cost (High to Low)" value="cost-desc" />
                <Picker.Item label="Cost (Low to High)" value="cost-asc" />
              </Picker>
            </View>
          </View>

          {filteredServices.length === 0 ? (
            <View style={styles.emptyState}>
              <Ionicons
                name="search-outline"
                size={48}
                color={theme.colors.text.secondary}
                style={{ opacity: 0.5, marginBottom: 8 }}
              />
              <Text style={styles.emptyText}>No matching services found</Text>
              <Text style={styles.emptySubtext}>
                Try adjusting your filters
              </Text>
            </View>
          ) : (
            <View style={styles.serviceList}>
              {filteredServices.map((service) => renderServiceItem(service))}
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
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
    justifyContent: "center",
    alignItems: "center",
  },
  header: {
    flexDirection: "row" as const,
    alignItems: "center" as const,
    justifyContent: "space-between" as const,
    padding: 16,
    backgroundColor: theme.colors.primary,
    paddingTop: Platform.OS === "ios" ? 100 : 90,
    paddingBottom: 20,
  },
  addButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
  },
  headerTitle: {
    color: theme.colors.text.inverse,
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
  },
  backButton: {
    padding: 8,
  },
  headerRight: {
    width: 40,
    alignItems: "flex-end" as const,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20, // Add some padding at the bottom for the last section
  },
  imageContainer: {
    height: 250,
    backgroundColor: theme.colors.card,
  },
  carImage: {
    width: "100%",
    height: "100%",
  },
  imagePlaceholder: {
    width: "100%",
    height: "100%",
    justifyContent: "center" as const,
    alignItems: "center" as const,
    backgroundColor: theme.colors.card,
  },
  section: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
    marginBottom: 0,
  },
  carName: {
    fontSize: 22,
    fontWeight: "600",
    color: theme.colors.text.primary,
    marginBottom: 20,
    textAlign: "center",
  },
  infoRow: {
    flexDirection: "row" as const,
    alignItems: "center" as const,
    marginBottom: 16,
  },
  infoText: {
    marginLeft: 12,
    color: theme.colors.text.primary,
    fontSize: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: theme.colors.text.primary,
    marginBottom: 16,
    textAlign: "center",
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
    textAlign: "center" as const,
    marginTop: 12,
    marginBottom: 20,
    fontSize: 16,
    fontWeight: "500",
  },
  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    padding: 32,
  },
  serviceSection: {
    padding: 16,
    backgroundColor: theme.colors.background,
  },
  sectionHeader: {
    flexDirection: "row" as const,
    justifyContent: "space-between" as const,
    alignItems: "center" as const,
    marginBottom: 20,
  },
  serviceList: {
    marginTop: 12,
  },
  filterContainer: {
    flexDirection: "row",
    marginBottom: 20,
    gap: 12,
    height: 50,
  },
  pickerContainer: {
    flex: 1,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: 8,
    height: 50,
    overflow: "hidden",
  },
  sortContainer: {
    flex: 1,
    borderWidth: 1,
    height: 50,
    borderColor: theme.colors.border,
    borderRadius: 8,
    overflow: "hidden",
  },
  picker: {
    height: 50,
    color: theme.colors.text.primary,
    backgroundColor: theme.colors.background,
  },
  serviceCard: {
    backgroundColor: theme.colors.card,
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  serviceHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  serviceDetails: {
    marginBottom: 16,
  },
  detailRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  detailIcon: {
    marginRight: 8,
    width: 20,
    textAlign: "center",
  },
  serviceText: {
    ...getFontStyle("body2"),
    color: theme.colors.text.secondary,
  },
  notesContainer: {
    flexDirection: "row",
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  serviceActions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    paddingTop: 12,
    marginTop: "auto",
  },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    marginLeft: 16,
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 4,
  },
  deleteButton: {
    borderColor: theme.colors.error,
  },
  actionText: {
    ...getFontStyle("button"),
    marginLeft: 4,
    fontSize: 14,
    fontWeight: "700",
    textTransform: "uppercase",
  },
  serviceName: {
    ...getFontStyle("subtitle1"),
    fontWeight: "600",
    color: theme.colors.text.primary,
    flex: 1,
    marginRight: 8,
  },
  serviceCost: {
    ...getFontStyle("subtitle1"),
    fontWeight: "600",
    color: theme.colors.primary,
  },
  serviceNotes: {
    ...getFontStyle("body2"),
    color: theme.colors.text.secondary,
    flex: 1,
    marginLeft: 4,
  },
  addButtonText: {
    ...getFontStyle("button"),
    color: theme.colors.primary,
    marginLeft: 4,
    fontWeight: "700",
    textTransform: "uppercase",
  },
  emptySubtext: {
    ...getFontStyle("body2"),
    color: theme.colors.text.secondary,
    textAlign: "center",
    marginTop: 8,
  },
  addServiceButton: {
    flexDirection: "row" as const,
    alignItems: "center" as const,
    justifyContent: "center" as const,
    padding: 12,
    borderRadius: 8,
    marginTop: 16,
    backgroundColor: "transparent",
    borderWidth: 1,
    borderStyle: "dashed",
  },
  addServiceText: {
    color: theme.colors.primary,
    marginLeft: 8,
    fontSize: 16,
    fontWeight: "700" as const,
    textTransform: "uppercase" as const,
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
    flexDirection: "row" as const,
    alignItems: "center" as const,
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
    alignItems: "center" as const,
    margin: 16,
  },
  buyText: {
    color: theme.colors.text.inverse,
    fontSize: 16,
    fontWeight: "600" as const,
  },
}));
