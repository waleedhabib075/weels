import AsyncStorage from '@react-native-async-storage/async-storage';

const CARS_STORAGE_KEY = '@weels_cars';

export interface CarImage {
  id: string;
  uri: string;
  description: string;
  type?: 'image' | 'video';
}

export interface Car {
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

export const saveCar = async (car: Omit<Car, 'id'>): Promise<Car> => {
  try {
    const newCar = {
      ...car,
      id: Date.now().toString(),
    };
    
    const existingCars = await getCars();
    const updatedCars = [...existingCars, newCar];
    
    await AsyncStorage.setItem(CARS_STORAGE_KEY, JSON.stringify(updatedCars));
    return newCar;
  } catch (error) {
    console.error('Error saving car:', error);
    throw error;
  }
};

export const getCars = async (): Promise<Car[]> => {
  try {
    const carsJson = await AsyncStorage.getItem(CARS_STORAGE_KEY);
    return carsJson ? JSON.parse(carsJson) : [];
  } catch (error) {
    console.error('Error getting cars:', error);
    return [];
  }
};

export const deleteCar = async (carId: string): Promise<boolean> => {
  try {
    const cars = await getCars();
    const updatedCars = cars.filter(car => car.id !== carId);
    await AsyncStorage.setItem(CARS_STORAGE_KEY, JSON.stringify(updatedCars));
    return true;
  } catch (error) {
    console.error('Error deleting car:', error);
    return false;
  }
};

export const getCarById = async (id: string): Promise<Car | null> => {
  try {
    const cars = await getCars();
    return cars.find(car => car.id === id) || null;
  } catch (error) {
    console.error('Error getting car by id:', error);
    return null;
  }
};

export const updateCar = async (id: string, updates: Partial<Car>): Promise<Car | null> => {
  try {
    const cars = await getCars();
    const carIndex = cars.findIndex(car => car.id === id);
    
    if (carIndex === -1) return null;
    
    const updatedCar = {
      ...cars[carIndex],
      ...updates,
      id // Ensure ID can't be changed
    };
    
    const updatedCars = [...cars];
    updatedCars[carIndex] = updatedCar;
    
    await AsyncStorage.setItem(CARS_STORAGE_KEY, JSON.stringify(updatedCars));
    return updatedCar;
  } catch (error) {
    console.error('Error updating car:', error);
    return null;
  }
};
