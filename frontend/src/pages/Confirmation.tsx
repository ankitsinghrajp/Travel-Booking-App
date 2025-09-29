import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Plane, Building, User, Mail, Phone, MapPin, Calendar, Users, Download } from "lucide-react";

const Confirmation = () => {
  const navigate = useNavigate();
  const [booking, setBooking] = useState<any>(null);

  useEffect(() => {
    const currentBooking = localStorage.getItem("currentBooking");
    if (currentBooking) {
      setBooking(JSON.parse(currentBooking));
    } else {
      navigate("/");
    }
  }, [navigate]);

  const handleDownloadTicket = () => {
    // In a real app, this would generate and download a PDF ticket
    alert("Ticket download feature will be implemented soon!");
  };

  if (!booking) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-lg">Loading confirmation details...</p>
        </div>
      </div>
    );
  }

  const isFlightBooking = booking.type === "flight";
  const item = isFlightBooking ? booking.flight : booking.hotel;

  return (
    <div className="min-h-screen bg-muted/30 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Success Header */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-12 h-12 text-success" />
          </div>
          <h1 className="text-3xl font-bold mb-2">Booking Confirmed!</h1>
          <p className="text-muted-foreground">
            Your {isFlightBooking ? "flight" : "hotel"} has been successfully booked
          </p>
          <div className="mt-4">
            <Badge variant="secondary" className="text-lg px-4 py-2">
              Booking ID: {booking.id}
            </Badge>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Booking Details */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                {isFlightBooking ? (
                  <Plane className="w-5 h-5" />
                ) : (
                  <Building className="w-5 h-5" />
                )}
                Booking Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {isFlightBooking ? (
                <>
                  <div>
                    <h3 className="font-semibold text-lg">{item.airline}</h3>
                    <p className="text-sm text-muted-foreground">{item.aircraft}</p>
                  </div>

                  <div className="bg-muted/50 p-4 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <div>
                        <div className="font-medium text-lg">{item.departure.time}</div>
                        <div className="text-sm text-muted-foreground">
                          {item.departure.city} ({item.departure.airport})
                        </div>
                      </div>
                      <Plane className="w-5 h-5 text-primary" />
                      <div className="text-right">
                        <div className="font-medium text-lg">{item.arrival.time}</div>
                        <div className="text-sm text-muted-foreground">
                          {item.arrival.city} ({item.arrival.airport})
                        </div>
                      </div>
                    </div>
                    <div className="text-center text-sm text-muted-foreground">
                      Duration: {item.duration} • {item.stops === 0 ? "Direct" : `${item.stops} stop(s)`}
                    </div>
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

                  <div className="bg-muted/50 p-4 rounded-lg">
                    <p className="text-sm">{item.description}</p>
                  </div>
                </>
              )}

              <Separator />

              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-primary" />
                  <span>Destination: {booking.destination}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-primary" />
                  <span>
                    {isFlightBooking ? "Departure" : "Check-in"}: {booking.checkIn}
                  </span>
                </div>
                {booking.checkOut && (
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-primary" />
                    <span>Check-out: {booking.checkOut}</span>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-primary" />
                  <span>Travelers: {booking.travelers}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Customer Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5" />
                Customer Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <User className="w-4 h-4 text-primary" />
                  <div>
                    <p className="font-medium">{booking.customerInfo.name}</p>
                    <p className="text-sm text-muted-foreground">Primary contact</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-primary" />
                  <div>
                    <p className="font-medium">{booking.customerInfo.email}</p>
                    <p className="text-sm text-muted-foreground">Confirmation sent</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-primary" />
                  <div>
                    <p className="font-medium">{booking.customerInfo.phone}</p>
                    <p className="text-sm text-muted-foreground">Contact number</p>
                  </div>
                </div>
              </div>

              <Separator />

              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Booking Date:</span>
                  <span>{new Date(booking.bookingDate).toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Status:</span>
                  <Badge variant="secondary" className="text-success">
                    {booking.status === "confirmed" ? "Confirmed" : booking.status}
                  </Badge>
                </div>
                <div className="flex justify-between font-semibold text-lg">
                  <span>Total Paid:</span>
                  <span className="text-primary">${booking.totalPrice}</span>
                </div>
              </div>

              <Separator />

              <div className="space-y-3">
                <Button
                  onClick={handleDownloadTicket}
                  variant="outline"
                  className="w-full"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download {isFlightBooking ? "Ticket" : "Voucher"}
                </Button>

                <Button
                  onClick={() => navigate("/bookings")}
                  className="w-full bg-gradient-hero text-white hover:opacity-90"
                >
                  View My Bookings
                </Button>

                <Button
                  onClick={() => navigate("/")}
                  variant="outline"
                  className="w-full"
                >
                  Book Another Trip
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Important Information */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Important Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
              {isFlightBooking ? (
                <>
                  <div>
                    <h4 className="font-semibold mb-2">Check-in Information</h4>
                    <ul className="space-y-1 text-muted-foreground">
                      <li>• Arrive at airport 2 hours before domestic flights</li>
                      <li>• Arrive at airport 3 hours before international flights</li>
                      <li>• Check-in online 24 hours before departure</li>
                      <li>• Bring valid photo ID and passport if required</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Baggage Policy</h4>
                    <ul className="space-y-1 text-muted-foreground">
                      <li>• One carry-on bag included</li>
                      <li>• Checked baggage fees may apply</li>
                      <li>• Check airline website for size restrictions</li>
                      <li>• Prohibited items list available online</li>
                    </ul>
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <h4 className="font-semibold mb-2">Check-in/Check-out</h4>
                    <ul className="space-y-1 text-muted-foreground">
                      <li>• Check-in time: 3:00 PM</li>
                      <li>• Check-out time: 11:00 AM</li>
                      <li>• Early check-in subject to availability</li>
                      <li>• Late check-out may incur additional charges</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Hotel Policies</h4>
                    <ul className="space-y-1 text-muted-foreground">
                      <li>• Free cancellation up to 24 hours before check-in</li>
                      <li>• Valid photo ID required at check-in</li>
                      <li>• Additional services available at front desk</li>
                      <li>• Contact hotel directly for special requests</li>
                    </ul>
                  </div>
                </>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Confirmation;