import { useSearchParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Plane, Clock, MapPin, Users } from "lucide-react";
import { mockFlights, Flight } from "@/data/mockData";

const Flights = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [flights, setFlights] = useState<Flight[]>([]);
  const [loading, setLoading] = useState(true);

  const destination = searchParams.get("destination");
  const checkIn = searchParams.get("checkIn");
  const travelers = searchParams.get("travelers");

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setFlights(mockFlights);
      setLoading(false);
    }, 1000);
  }, []);

  const handleBookFlight = (flight: Flight) => {
    const bookingData = {
      type: "flight",
      flight,
      destination,
      checkIn,
      travelers,
    };
    
    localStorage.setItem("pendingBooking", JSON.stringify(bookingData));
    navigate("/booking");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Plane className="w-12 h-12 animate-pulse text-primary mx-auto mb-4" />
          <p className="text-lg">Searching for flights...</p>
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
                  <span>To: <strong>{destination}</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-primary" />
                  <span>Date: <strong>{checkIn}</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-primary" />
                  <span>Travelers: <strong>{travelers}</strong></span>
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
          <h1 className="text-3xl font-bold mb-2">Available Flights</h1>
          <p className="text-muted-foreground">
            {flights.length} flights found for your search
          </p>
        </div>

        {/* Flight Results */}
        <div className="space-y-4">
          {flights.map((flight) => (
            <Card key={flight.id} className="hover:shadow-hover transition-shadow">
              <CardContent className="p-6">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-center">
                  {/* Flight Details */}
                  <div className="lg:col-span-2">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                        <Plane className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">{flight.airline}</h3>
                        <p className="text-sm text-muted-foreground">{flight.aircraft}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="text-center">
                        <div className="text-2xl font-bold">{flight.departure.time}</div>
                        <div className="text-sm text-muted-foreground">{flight.departure.airport}</div>
                        <div className="text-sm text-muted-foreground">{flight.departure.city}</div>
                      </div>

                      <div className="flex-1 mx-4 text-center">
                        <div className="text-sm text-muted-foreground mb-1">{flight.duration}</div>
                        <div className="h-px bg-border relative">
                          <Plane className="w-4 h-4 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-background text-primary" />
                        </div>
                        <div className="text-sm text-muted-foreground mt-1">
                          {flight.stops === 0 ? "Direct" : `${flight.stops} stop${flight.stops > 1 ? "s" : ""}`}
                        </div>
                      </div>

                      <div className="text-center">
                        <div className="text-2xl font-bold">{flight.arrival.time}</div>
                        <div className="text-sm text-muted-foreground">{flight.arrival.airport}</div>
                        <div className="text-sm text-muted-foreground">{flight.arrival.city}</div>
                      </div>
                    </div>
                  </div>

                  {/* Price and Badges */}
                  <div className="text-center">
                    <div className="mb-4">
                      {flight.stops === 0 && (
                        <Badge variant="secondary" className="mb-2">
                          Direct Flight
                        </Badge>
                      )}
                    </div>
                    <div className="text-3xl font-bold text-primary mb-2">
                      ₹{flight.price}
                    </div>
                    <div className="text-sm text-muted-foreground">per person</div>
                  </div>

                  {/* Book Button */}
                  <div className="text-center">
                    <Button
                      onClick={() => handleBookFlight(flight)}
                      className="w-full bg-gradient-hero text-white hover:opacity-90"
                      size="lg"
                    >
                      Book Now
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* No Results */}
        {flights.length === 0 && (
          <Card className="text-center py-12">
            <CardContent>
              <Plane className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">No flights found</h3>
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

export default Flights;