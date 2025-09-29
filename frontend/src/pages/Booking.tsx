import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { Plane, Building, User, Mail, Phone, MapPin, Calendar, Users } from "lucide-react";

const Booking = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [bookingData, setBookingData] = useState<any>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  useEffect(() => {
    const pendingBooking = localStorage.getItem("pendingBooking");
    if (pendingBooking) {
      setBookingData(JSON.parse(pendingBooking));
    } else {
      navigate("/");
    }
  }, [navigate]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.phone) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    // Generate booking confirmation
    const confirmationData = {
      id: `TB${Date.now()}`,
      ...bookingData,
      customerInfo: formData,
      status: "confirmed",
      bookingDate: new Date().toISOString(),
      totalPrice: bookingData.type === "flight" 
        ? bookingData.flight.price * parseInt(bookingData.travelers?.replace(/\D/g, '') || '1')
        : bookingData.hotel.pricePerNight * parseInt(bookingData.travelers?.replace(/\D/g, '') || '1'),
    };

    // Store booking in localStorage (in a real app, this would be saved to a database)
    const existingBookings = JSON.parse(localStorage.getItem("userBookings") || "[]");
    existingBookings.push(confirmationData);
    localStorage.setItem("userBookings", JSON.stringify(existingBookings));

    // Clear pending booking
    localStorage.removeItem("pendingBooking");

    // Navigate to confirmation
    localStorage.setItem("currentBooking", JSON.stringify(confirmationData));
    navigate("/confirmation");
  };

  if (!bookingData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-lg">Loading booking details...</p>
        </div>
      </div>
    );
  }

  const isFlightBooking = bookingData.type === "flight";
  const item = isFlightBooking ? bookingData.flight : bookingData.hotel;
  const travelers = parseInt(bookingData.travelers?.replace(/\D/g, '') || '1');
  const totalPrice = item.price ? item.price * travelers : item.pricePerNight * travelers;

  return (
    <div className="min-h-screen bg-muted/30 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Complete Your Booking</h1>
          <p className="text-muted-foreground">
            Please provide your details to confirm your {isFlightBooking ? "flight" : "hotel"} booking
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Booking Form */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5" />
                Contact Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your full name"
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Enter your email"
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Enter your phone number"
                    className="mt-2"
                  />
                </div>

                <Button 
                  type="submit" 
                  className="w-full bg-gradient-hero text-white hover:opacity-90"
                  size="lg"
                >
                  Confirm Booking - ₹{totalPrice}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Booking Summary */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                {isFlightBooking ? (
                  <Plane className="w-5 h-5" />
                ) : (
                  <Building className="w-5 h-5" />
                )}
                Booking Summary
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {isFlightBooking ? (
                <>
                  <div>
                    <h3 className="font-semibold text-lg">{item.airline}</h3>
                    <p className="text-sm text-muted-foreground">{item.aircraft}</p>
                  </div>

                  <div className="flex justify-between items-center">
                    <div>
                      <div className="font-medium">{item.departure.time}</div>
                      <div className="text-sm text-muted-foreground">
                        {item.departure.city} ({item.departure.airport})
                      </div>
                    </div>
                    <Plane className="w-4 h-4 text-primary" />
                    <div className="text-right">
                      <div className="font-medium">{item.arrival.time}</div>
                      <div className="text-sm text-muted-foreground">
                        {item.arrival.city} ({item.arrival.airport})
                      </div>
                    </div>
                  </div>

                  <div className="text-center text-sm text-muted-foreground">
                    Duration: {item.duration} • {item.stops === 0 ? "Direct" : `${item.stops} stop(s)`}
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <h3 className="font-semibold text-lg">{item.name}</h3>
                    <p className="text-sm text-muted-foreground flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {item.location}
                    </p>
                  </div>

                  <div className="flex items-center gap-1">
                    {Array.from({ length: item.rating }, (_, i) => (
                      <span key={i} className="text-yellow-400">★</span>
                    ))}
                    <span className="text-sm text-muted-foreground ml-2">
                      {item.rating} stars
                    </span>
                  </div>

                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </>
              )}

              <Separator />

              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-primary" />
                  <span>Destination: {bookingData.destination}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-primary" />
                  <span>
                    {isFlightBooking ? "Departure" : "Check-in"}: {bookingData.checkIn}
                  </span>
                </div>
                {bookingData.checkOut && (
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-primary" />
                    <span>Check-out: {bookingData.checkOut}</span>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-primary" />
                  <span>Travelers: {bookingData.travelers}</span>
                </div>
              </div>

              <Separator />

              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Price per {isFlightBooking ? "person" : "night"}:</span>
                  <span>₹{item.price || item.pricePerNight}</span>
                </div>
                <div className="flex justify-between">
                  <span>Quantity:</span>
                  <span>{travelers} {travelers === 1 ? "traveler" : "travelers"}</span>
                </div>
                <Separator />
                <div className="flex justify-between font-semibold text-lg">
                  <span>Total:</span>
                  <span className="text-primary">₹{totalPrice}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Booking;