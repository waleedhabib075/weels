import { useRouter, useFocusEffect } from 'expo-router';
import React, { useEffect, useState, useCallback } from 'react';
import { StyleSheet, Text, View, Image, ScrollView, TouchableOpacity, Dimensions, RefreshControl } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { createThemedStyles } from '@/hooks/useTheme';
import { getFontStyle } from '@/utils/fontHelper';
import { getCars, Car as CarType } from '@/utils/carStorage';

const { width } = Dimensions.get('window');

type Car = CarType;

export default function MyCars() {
  const router = useRouter();
  const { theme } = useTheme();
  const styles = useStyles();
  const [cars, setCars] = useState<Car[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const [refreshing, setRefreshing] = useState(false);

  const loadCars = useCallback(async () => {
    try {
      setRefreshing(true);
      const savedCars = await getCars();
      setCars(savedCars);
    } catch (error) {
      console.error('Error loading cars:', error);
      // Optionally show an error message to the user
    } finally {
      setRefreshing(false);
      setIsLoading(false);
    }
  }, []);

  // Load cars when the screen comes into focus
  useFocusEffect(
    useCallback(() => {
      loadCars();
    }, [loadCars])
  );

  // Initial load
  useEffect(() => {
    loadCars();
  }, [loadCars]);

  const handleAddNewCar = () => {
    router.push('/newcars');
  };

  const handleCarPress = (car: Car) => {
    // Navigate to car details or edit screen
    router.push({
      pathname: '/savedCarDetails',
      params: { carId: car.id }
    });
  };

  const renderCarItem = (car: Car) => (
    <View key={car.id} style={styles.carItemContainer}>
      <TouchableOpacity 
        style={styles.carItem}
        onPress={() => handleCarPress(car)}
      >
        {car.images.length > 0 ? (
          <Image 
            source={{ uri: car.images[0].uri }} 
            style={styles.carImage}
            resizeMode="cover"
          />
        ) : (
          <View style={styles.noImage}>
            <Ionicons name="car-sport-outline" size={48} color={theme.colors.text.primary} style={{ opacity: 0.5 }} />
          </View>
        )}
        <View style={styles.carInfo}>
          <Text style={styles.carTitle}>
            {car.vin || 'New Car'}
          </Text>
          <View style={styles.carDetails}>
            <Text style={styles.carDetail}>Mileage: {car.mileage} mi</Text>
            <Text style={styles.carDetail}>Added: {car.date}</Text>
          </View>
        </View>
        <Ionicons 
          name="chevron-forward" 
          size={24} 
          color={theme.colors.text.primary} 
          style={{ opacity: 0.5 }} 
        />
      </TouchableOpacity>
      <TouchableOpacity 
        style={styles.repairButton}
        onPress={() => router.push({
          pathname: '/repair',
          params: { carId: car.id, carName: `${car.year} ${car.make} ${car.model}` }
        })}
      >
        <Ionicons name="build" size={20} color={theme.colors.text.inverse} />
        <Text style={styles.repairButtonText}>Repair</Text>
      </TouchableOpacity>
    </View>
  );

  if (isLoading) {
    return (
      <View style={styles.container}>
        <Text>Loading your cars...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Cars</Text>
      </View>

      <ScrollView 
        style={styles.scrollView}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={loadCars}
            colors={[theme.colors.primary]}
            tintColor={theme.colors.primary}
          />
        }
      >
        {cars.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons name="car-outline" size={64} color={theme.colors.text.primary} style={{ opacity: 0.5 }} />
            <Text style={styles.emptyStateText}>No cars added yet</Text>
            <Text style={styles.emptyStateSubtext}>Add your first car to get started</Text>
          </View>
        ) : (
          <View style={styles.carsList}>
            {cars.map((car) => renderCarItem(car))}
          </View>
        )}
      </ScrollView>

      <TouchableOpacity 
        style={styles.addButton}
        onPress={handleAddNewCar}
      >
        <Ionicons name="add" size={24} color="white" />
        <Text style={styles.addButtonText}>Add New Car</Text>
      </TouchableOpacity>
    </View>
  );
}

const useStyles = createThemedStyles((theme) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    padding: 20,
    paddingTop: 60,
    paddingBottom: 16,
    backgroundColor: theme.colors.background,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  headerTitle: {
    ...getFontStyle('Montserrat', '600'),
    fontSize: theme.typography.fontSize.xl,
    color: theme.colors.text,
  },
  scrollView: {
    flex: 1,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyStateText: {
    ...getFontStyle('Montserrat', '600'),
    fontSize: theme.typography.fontSize.lg,
    color: theme.colors.text,
    marginTop: 16,
    marginBottom: 8,
  },
  emptyStateSubtext: {
    ...getFontStyle('Montserrat', '400'),
    fontSize: theme.typography.fontSize.md,
    color: theme.colors.textSecondary,
    textAlign: 'center',
  },
  carsList: {
    padding: 16,
  },
  carItemContainer: {
    marginBottom: 12,
  },
  carItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: theme.colors.background,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  repairButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.primary,
    padding: 12,
    borderRadius: 8,
    marginTop: 8,
  },
  repairButtonText: {
    color: theme.colors.text.inverse,
    marginLeft: 8,
    ...getFontStyle('button'),
  },
  carImage: {
    width: 80,
    height: 60,
    borderRadius: 8,
    backgroundColor: theme.colors.background,
  },
  noImage: {
    width: 80,
    height: 60,
    borderRadius: 8,
    backgroundColor: theme.colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  carInfo: {
    flex: 1,
    marginLeft: 16,
  },
  carTitle: {
    ...getFontStyle('Montserrat', '600'),
    fontSize: theme.typography.fontSize.md,
    color: theme.colors.text,
    marginBottom: 4,
  },
  carDetails: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  carDetail: {
    ...getFontStyle('Montserrat', '400'),
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.textSecondary,
    marginRight: 12,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.primary,
    bottom: 50,
    padding: 16,
    margin: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  addButtonText: {
    ...getFontStyle('Montserrat', '600'),
    color: 'white',
    fontSize: theme.typography.fontSize.md,
    marginLeft: 8,
  },
}));