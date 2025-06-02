// src/context/CarSearchContext.tsx
import React, { createContext, useState, useContext, ReactNode } from 'react';

// Define the shape of the car search filters
export interface CarSearchFilters {
  minPrice: number;
  maxPrice: number;
  category: string[];
  engine: string[];
  transmission: string[];
  drivetrain: string[];
  manufacturer: string[];
  color: string[];
}

// Initial state for the filters
const initialFilters: CarSearchFilters = {
  minPrice: 5000,
  maxPrice: 100000,
  category: [],
  engine: [],
  transmission: [],
  drivetrain: [],
  manufacturer: [],
  color: []
};

// Context type
interface CarSearchContextType {
  filters: CarSearchFilters;
  updateFilter: <K extends keyof CarSearchFilters>(
    key: K, 
    value: CarSearchFilters[K]
  ) => void;
  resetFilters: () => void;
}

// Create the context
const CarSearchContext = createContext<CarSearchContextType>({
  filters: initialFilters,
  updateFilter: () => {},
  resetFilters: () => {}
});

// Provider component
export const CarSearchProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [filters, setFilters] = useState<CarSearchFilters>(initialFilters);

  // Generic update function for filters
  const updateFilter = <K extends keyof CarSearchFilters>(
    key: K, 
    value: CarSearchFilters[K]
  ) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  // Reset all filters to initial state
  const resetFilters = () => {
    setFilters(initialFilters);
  };

  return (
    <CarSearchContext.Provider value={{ 
      filters, 
      updateFilter, 
      resetFilters 
    }}>
      {children}
    </CarSearchContext.Provider>
  );
};

// Custom hook to use the CarSearch context
export const useCarSearch = () => {
  const context = useContext(CarSearchContext);
  
  if (!context) {
    throw new Error('useCarSearch must be used within a CarSearchProvider');
  }
  
  return context;
};