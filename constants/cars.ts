// src/data/cars.ts
export interface Car {
    id: number;
    name: string;
    price: number;
    category: string;
    body: string;
    engine: string;
    transmission: string;
    drivetrain: string;
    manufacturer: string;
    color: string;
    designSpecs: string;
    image: string;
    isFavorite?: boolean;
  }
  
  export const cars: Car[] = [
    { 
      id: 1, 
      name: 'Toyota Supra', 
      price: 50000, 
      category: 'Sports Car', 
      body: 'Coupe', 
      engine: 'V6 Turbo', 
      transmission: 'Automatic', 
      drivetrain: 'RWD', 
      manufacturer: 'Toyota', 
      color: 'Red', 
      designSpecs: 'High Performance', 
      image: 'https://images.pexels.com/photos/210019/pexels-photo-210019.jpeg?cs=srgb&dl=pexels-pixabay-210019.jpg&fm=jpg',
      isFavorite: false
    },
    { 
      id: 2, 
      name: 'Ford Mustang GT', 
      price: 45000, 
      category: 'Muscle Car', 
      body: 'Coupe', 
      engine: 'V8', 
      transmission: 'Manual', 
      drivetrain: 'RWD', 
      manufacturer: 'Ford', 
      color: 'Blue', 
      designSpecs: 'Classic Muscle', 
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlPodyeo9NhDyCoX1WIr_jW6FvSkZEzh8K67XnHO903Jtj9MhT_n3CWev2cB6G4XZdyGk&usqp=CAU',
      isFavorite: false
    },
    { 
      id: 3, 
      name: 'Honda Civic Type R', 
      price: 42000, 
      category: 'Hatchback', 
      body: 'Compact', 
      engine: 'I4 Turbo', 
      transmission: 'Manual', 
      drivetrain: 'FWD', 
      manufacturer: 'Honda', 
      color: 'White', 
      designSpecs: 'Track Ready', 
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQE1b6_77eeDUxPxSK6aja39ELCpzSIFKpKhEzgW1LmM3Z6QtY8YpN_20qdbGMD_bmEiXs&usqp=CAU',
      isFavorite: false
    },
    { 
      id: 4, 
      name: 'Chevrolet Silverado 1500', 
      price: 52000, 
      category: 'Truck', 
      body: 'Pickup', 
      engine: 'V8', 
      transmission: 'Automatic', 
      drivetrain: '4WD', 
      manufacturer: 'Chevrolet', 
      color: 'Black', 
      designSpecs: 'Heavy-Duty', 
      image: 'https://di-uploads-pod25.dealerinspire.com/rickhendrickchevynorfolk/uploads/2021/04/2021-chevy-silverado-1500.jpeg',
      isFavorite: false
    },
    { 
      id: 5, 
      name: 'Ferrari 488 Spider', 
      price: 280000, 
      category: 'Sports Car', 
      body: 'Convertible', 
      engine: 'V8 Twin Turbo', 
      transmission: 'Automatic', 
      drivetrain: 'RWD', 
      manufacturer: 'Ferrari', 
      color: 'Yellow', 
      designSpecs: 'Exotic Supercar', 
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmUkTixrUZw78p3ASv5oyU29ONeZ0x7ySdPcui2_LSho1t4vmTKLQ1uOqzlAKt9PM20ak&usqp=CAU',
      isFavorite: false
    },
  ];
  
  // Utility functions
  export const toggleFavorite = (carId: number, currentCars: Car[]): Car[] => {
    return currentCars.map(car => 
      car.id === carId ? { ...car, isFavorite: !car.isFavorite } : car
    );
  };
  
  export const findCarById = (carId: number, cars: Car[]): Car | undefined => {
    return cars.find(car => car.id === carId);
  };
  
  // Filter functions
  export const filterCarsByCategory = (category: string, cars: Car[]): Car[] => {
    return cars.filter(car => car.category.toLowerCase() === category.toLowerCase());
  };
  
  export const filterCarsByManufacturer = (manufacturer: string, cars: Car[]): Car[] => {
    return cars.filter(car => car.manufacturer.toLowerCase() === manufacturer.toLowerCase());
  };
  
  export const filterCarsByPriceRange = (minPrice: number, maxPrice: number, cars: Car[]): Car[] => {
    return cars.filter(car => car.price >= minPrice && car.price <= maxPrice);
  };