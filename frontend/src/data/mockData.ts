
import mariottImage from "../assets/mariott.jpg";
import RadissonImage from "../assets/Radisson.jpg";
import modernImage from "../assets/modernSuites.jpg";
import kiwiImage from "../assets/kiwi.jpg";
export interface Flight {
  id: string;
  airline: string;
  departure: {
    city: string;
    airport: string;
    time: string;
    date: string;
  };
  arrival: {
    city: string;
    airport: string;
    time: string;
    date: string;
  };
  duration: string;
  price: number;
  stops: number;
  aircraft: string;
}

export interface Hotel {
  id: string;
  name: string;
  location: string;
  rating: number;
  pricePerNight: number;
  amenities: string[];
  imageUrl: string;
  description: string;
  availableRooms: number;
}

export const mockFlights: Flight[] = [
  {
    id: "FL001",
    airline: "Air India",
    departure: {
      city: "Indore",
      airport: "DAH",
      time: "18:45",
      date: "2024-01-15",
    },
    arrival: {
      city: "Paris",
      airport: "CDG",
      time: "08:00",
      date: "2024-01-16",
    },
    duration: "7h 15m",
    price: 12340,
    stops: 0,
    aircraft: "Boeing 777",
  },
  {
    id: "FL002",
    airline: "Sky Airways",
    departure: {
      city: "New York",
      airport: "JFK",
      time: "08:30",
      date: "2024-01-15",
    },
    arrival: {
      city: "Paris",
      airport: "CDG",
      time: "21:45",
      date: "2024-01-15",
    },
    duration: "7h 15m",
    price: 34000,
    stops: 0,
    aircraft: "Boeing 787",
  },
  {
    id: "FL003",
    airline: "Ocean Air",
    departure: {
      city: "New York",
      airport: "LGA",
      time: "14:20",
      date: "2024-01-15",
    },
    arrival: {
      city: "Paris",
      airport: "ORY",
      time: "05:30",
      date: "2024-01-16",
    },
    duration: "9h 10m",
    price: 56000,
    stops: 1,
    aircraft: "Airbus A330",
  },
  ];

export const mockHotels: Hotel[] = [
  {
    id: "HT001",
    name: "Indore Mariott Hotel",
    location: "Indore, India",
    rating: 5,
    pricePerNight: 6000,
    amenities: ["Free WiFi", "Spa", "Pool", "Restaurant", "Gym", "Concierge"],
    imageUrl: mariottImage,
    description: "Offering spa facilities, a fitness centre, and year-round outdoor swimming pool, this property delight.",
    availableRooms: 12,
  },
  {
    id: "HT002",
    name: "Radisson Blu Mumbai International Airport",
    location: "Mumbai, India",
    rating: 4,
    pricePerNight: 7000,
    amenities: ["Free WiFi", "Restaurant", "Bar", "24/7 Reception"],
    imageUrl: RadissonImage,
    description: "Offering a rooftop swimming pool, spa facilities, and diverse dining options for ultimate relaxation..",
    availableRooms: 8,
  },
  {
    id: "HT003",
    name: "Modern Suites",
    location: "La Défense, Paris",
    rating: 4,
    pricePerNight: 12000,
    amenities: ["Free WiFi", "Gym", "Business Center", "Parking"],
    imageUrl: modernImage,
    description: "Contemporary hotel perfect for business and leisure travelers.",
    availableRooms: 15,
  },
  {
    id: "HT004",
    name: "Kiwi Inn",
    location: "Seine Banks, Paris",
    rating: 3,
    pricePerNight: 9000,
    amenities: ["Free WiFi", "Restaurant", "River View"],
    imageUrl: kiwiImage,
    description: "Cozy hotel with beautiful Seine river views.",
    availableRooms: 6,
  },
];

export interface BookingData {
  id: string;
  type: "flight" | "hotel";
  status: "confirmed" | "pending" | "cancelled";
  customerInfo: {
    name: string;
    email: string;
    phone: string;
  };
  destination: string;
  dates: {
    checkIn: string;
    checkOut?: string;
  };
  travelers: string;
  totalPrice: number;
  bookingDate: string;
  details: Flight | Hotel;
}