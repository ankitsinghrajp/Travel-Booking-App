import { useSearchParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building, MapPin, Star, Wifi, Car, Dumbbell, Users, Clock } from "lucide-react";
import { mockHotels, Hotel } from "@/data/mockData";

const amenityIcons: Record<string, any> = {
  "Free WiFi": Wifi,
  "Parking": Car,
  "Gym": Dumbbell,
  "Pool": "🏊",
  "Spa": "💆",
  "Restaurant": "🍽️",
  "Bar": "🍸",
  "Business Center": "💼",
  "24/7 Reception": Clock,
  "Concierge": "🛎️",
  "River View": "🌊",
};

const Hotels = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [loading, setLoading] = useState(true);

  const destination = searchParams.get("destination");
  const checkIn = searchParams.get("checkIn");
  const checkOut = searchParams.get("checkOut");
  const travelers = searchParams.get("travelers");

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setHotels(mockHotels);
      setLoading(false);
    }, 1000);
  }, []);

  const handleBookHotel = (hotel: Hotel) => {
    const bookingData = {
      type: "hotel",
      hotel,
      destination,
      checkIn,
      checkOut,
      travelers,
    };
    
    localStorage.setItem("pendingBooking", JSON.stringify(bookingData));
    navigate("/booking");
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < rating ? "text-yellow-400 fill-current" : "text-gray-300"
        }`}
      />
    ));
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Building className="w-12 h-12 animate-pulse text-primary mx-auto mb-4" />
          <p className="text-lg">Searching for hotels...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/30 py-8">
      <div className="container mx-auto px-4">
        {/* Search Summary */}
        <div className="mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-wrap items-center gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-primary" />
                  <span>Location: <strong>{destination}</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-primary" />
                  <span>Check-in: <strong>{checkIn}</strong></span>
                </div>
                {checkOut && (
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-primary" />
                    <span>Check-out: <strong>{checkOut}</strong></span>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-primary" />
                  <span>Guests: <strong>{travelers}</strong></span>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => navigate("/")}
                >
                  Modify Search
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Results Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">Available Hotels</h1>
          <p className="text-muted-foreground">
            {hotels.length} hotels found in {destination}
          </p>
        </div>

        {/* Hotel Results */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {hotels.map((hotel) => (
            <Card key={hotel.id} className="hover:shadow-hover transition-shadow overflow-hidden">
              <div className="aspect-video relative overflow-hidden">
                <img 
                  src={hotel.imageUrl} 
                  alt={hotel.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4">
                  <Badge variant="secondary" className="bg-white/10">
                    {hotel.availableRooms} rooms available
                  </Badge>
                </div>
              </div>

              <CardContent className="p-6">
                <div className="mb-4">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-xl font-semibold">{hotel.name}</h3>
                    <div className="flex items-center gap-1">
                      {renderStars(hotel.rating)}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground mb-3">
                    <MapPin className="w-4 h-4" />
                    <span className="text-sm">{hotel.location}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">
                    {hotel.description}
                  </p>
                </div>

                {/* Amenities */}
                <div className="mb-6">
                  <h4 className="text-sm font-medium mb-3">Amenities</h4>
                  <div className="flex flex-wrap gap-2">
                    {hotel.amenities.slice(0, 4).map((amenity) => {
                      const IconComponent = amenityIcons[amenity];
                      return (
                        <Badge key={amenity} variant="outline" className="text-xs">
                          {typeof IconComponent === "string" ? (
                            <span className="mr-1">{IconComponent}</span>
                          ) : IconComponent ? (
                            <IconComponent className="w-3 h-3 mr-1" />
                          ) : null}
                          {amenity}
                        </Badge>
                      );
                    })}
                    {hotel.amenities.length > 4 && (
                      <Badge variant="outline" className="text-xs">
                        +{hotel.amenities.length - 4} more
                      </Badge>
                    )}
                  </div>
                </div>

                {/* Price and Book Button */}
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-bold text-primary">
                      ₹{hotel.pricePerNight}
                    </div>
                    <div className="text-sm text-muted-foreground">per night</div>
                  </div>
                  <Button
                    onClick={() => handleBookHotel(hotel)}
                    className="bg-gradient-hero text-white hover:opacity-90"
                  >
                    Book Now
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* No Results */}
        {hotels.length === 0 && (
          <Card className="text-center py-12">
            <CardContent>
              <Building className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">No hotels found</h3>
              <p className="text-muted-foreground mb-4">
                Try adjusting your search criteria
              </p>
              <Button onClick={() => navigate("/")} variant="outline">
                New Search
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Hotels;