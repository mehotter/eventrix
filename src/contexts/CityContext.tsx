import { createContext, useContext, useState, ReactNode } from 'react';

const cities = [
  'Mumbai',
  'Delhi',
  'Bangalore',
  'Hyderabad',
  'Chennai',
  'Kolkata',
  'Pune',
  'Goa',
];

interface CityContextType {
  city: string;
  setCity: (city: string) => void;
  cities: string[];
}

const CityContext = createContext<CityContextType>({
  city: 'Mumbai',
  setCity: () => {},
  cities,
});

export const CityProvider = ({ children }: { children: ReactNode }) => {
  const [city, setCity] = useState('Mumbai');
  return (
    <CityContext.Provider value={{ city, setCity, cities }}>
      {children}
    </CityContext.Provider>
  );
};

export const useCity = () => useContext(CityContext);
