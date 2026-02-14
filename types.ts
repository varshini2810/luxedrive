
export interface Car {
  id: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  type: 'Sedan' | 'SUV' | 'Coupe' | 'Electric' | 'Sport';
  image: string;
  transmission: string;
  fuel: string;
  hp: number;
}

export type Brand = 'All' | 'Tesla' | 'BMW' | 'Porsche' | 'Audi' | 'Mercedes' | 'Ferrari';
export type CarType = 'All' | 'Sedan' | 'SUV' | 'Coupe' | 'Electric' | 'Sport';
