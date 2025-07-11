import AsyncStorage from '@react-native-async-storage/async-storage';

const SERVICE_STORAGE_KEY = '@weels_services';

export type ServiceType = 'oil' | 'tire' | 'brake' | 'inspection' | 'battery' | 'custom' | 'maintenance';

export interface Service {
  id: string;
  name: string;
  date: string;
  mileage: string;
  cost: string;
  notes: string;
  carId: string;
  serviceType: ServiceType;
  createdAt: string;
}

export const saveService = async (service: Omit<Service, 'id' | 'createdAt'>): Promise<Service> => {
  try {
    const newService: Service = {
      ...service,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };

    const existingServices = await getServices();
    const updatedServices = [...existingServices, newService];
    
    await AsyncStorage.setItem(SERVICE_STORAGE_KEY, JSON.stringify(updatedServices));
    return newService;
  } catch (error) {
    console.error('Error saving service:', error);
    throw error;
  }
};

export const getServices = async (carId?: string): Promise<Service[]> => {
  try {
    const jsonValue = await AsyncStorage.getItem(SERVICE_STORAGE_KEY);
    const services = jsonValue ? JSON.parse(jsonValue) : [];
    
    if (carId) {
      return services.filter((service: Service) => service.carId === carId);
    }
    
    return services;
  } catch (error) {
    console.error('Error getting services:', error);
    return [];
  }
};

export const deleteService = async (serviceId: string): Promise<boolean> => {
  try {
    const services = await getServices();
    const updatedServices = services.filter(service => service.id !== serviceId);
    
    await AsyncStorage.setItem(SERVICE_STORAGE_KEY, JSON.stringify(updatedServices));
    return true;
  } catch (error) {
    console.error('Error deleting service:', error);
    return false;
  }
};
