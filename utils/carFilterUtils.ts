// src/utils/carFilterUtils.ts
import { Car } from '../constants/cars';
import { CarSearchFilters } from '../context/preferencesContext';

export const filterCars = (cars: Car[], filters: CarSearchFilters): Car[] => {
  return cars.filter(car => {
    // Price filter
    const isPriceInRange = 
      car.price >= filters.minPrice && 
      car.price <= filters.maxPrice;

    // Categorical filters with multi-select support
    const isCategoryMatch = 
      filters.category.length === 0 || 
      filters.category.includes(car.category);

    const isEngineMatch = 
      filters.engine.length === 0 || 
      filters.engine.some(engine => car.engine.includes(engine));

    const isTransmissionMatch = 
      filters.transmission.length === 0 || 
      filters.transmission.includes(car.transmission);

    const isDrivetrainMatch = 
      filters.drivetrain.length === 0 || 
      filters.drivetrain.includes(car.drivetrain);

    const isManufacturerMatch = 
      filters.manufacturer.length === 0 || 
      filters.manufacturer.includes(car.manufacturer);

    const isColorMatch = 
      filters.color.length === 0 || 
      filters.color.includes(car.color);

    // Return true only if all selected filters match
    return (
      isPriceInRange &&
      isCategoryMatch &&
      isEngineMatch &&
      isTransmissionMatch &&
      isDrivetrainMatch &&
      isManufacturerMatch &&
      isColorMatch
    );
  });
};

// Utility to get unique values for filter options
export const getFilterOptions = (cars: Car[], field: keyof Car): string[] => {
  return [...new Set(cars.map(car => car[field] as string))];
};

// Utility to get price range
export const getPriceRange = (cars: Car[]) => {
  const prices = cars.map(car => car.price);
  return {
    min: Math.min(...prices),
    max: Math.max(...prices)
  };
};