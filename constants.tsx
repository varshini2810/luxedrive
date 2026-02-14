
import { Car } from './types';

export const CARS: Car[] = [
  {
    id: '1',
    brand: 'Porsche',
    model: 'Taycan Turbo S',
    year: 2024,
    price: 24400000,
    type: 'Electric',
    image: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?q=80&w=1000',
    transmission: 'Automatic',
    fuel: 'Electric',
    hp: 750
  },
  {
    id: '2',
    brand: 'Tesla',
    model: 'Model S Plaid',
    year: 2023,
    price: 15000000,
    type: 'Electric',
    image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?q=80&w=1000',
    transmission: 'Automatic',
    fuel: 'Electric',
    hp: 1020
  },

  {
    id: '4',
    brand: 'BMW',
    model: 'M4 Competition',
    year: 2024,
    price: 15300000,
    type: 'Coupe',
    image: 'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?q=80&w=1000',
    transmission: 'M Steptronic',
    fuel: 'Petrol',
    hp: 503
  },
  {
    id: '5',
    brand: 'Mercedes',
    model: 'AMG G 63',
    year: 2023,
    price: 33000000,
    type: 'SUV',
    image: 'https://images.unsplash.com/photo-1600762153545-cf802b545465?q=80&w=1000',
    transmission: 'Automatic',
    fuel: 'Petrol',
    hp: 577
  },
  {
    id: '6',
    brand: 'Ferrari',
    model: 'SF90 Stradale',
    year: 2024,
    price: 75000000,
    type: 'Sport',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1000',
    transmission: 'Automatic',
    fuel: 'Hybrid',
    hp: 986
  }
];

export const BRANDS: string[] = ['All', 'Tesla', 'BMW', 'Porsche', 'Audi', 'Mercedes', 'Ferrari'];
export const TYPES: string[] = ['All', 'Sedan', 'SUV', 'Coupe', 'Electric', 'Sport'];
