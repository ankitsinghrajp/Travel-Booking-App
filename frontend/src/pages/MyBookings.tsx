import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Plane, Building, Calendar, MapPin, Users, Eye, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const MyBookings = () => {
  const [bookings, setBookings] = useState<any[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    const userBookings = JSON.parse(localStorage.getItem("userBookings") || "[]");
    setBookings(userBookings);
  }, []);

  const handleCancelBooking = (bookingId: string) => {
    const updatedBookings = bookings.map(booking =>
      booking.id === bookingId
        ? { ...booking, status: "cancelled" }
        : booking
    );
    setBookings(updatedBookings);
    localStorage.setItem("userBookings", JSON.stringify(updatedBookings));
    
    toast({
      title: "Booking Cancelled",
      description: "Your booking has been successfully cancelled.",
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-success text-success-foreground";
      case "pending":
        return "bg-warning text-warning-foreground";
      case "cancelled":
        return "bg-destructive text-destructive-foreground";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  if (bookings.length === 0) {
    return (
      <div className="min-h-screen bg-muted/30 flex items-center justify-center">
        <Card className="text-center py-12 max-w-md mx-auto">
          <CardContent>
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Plane className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold mb-2">No Bookings Yet</h3>
            <p className="text-muted-foreground mb-4">
              You haven't made any bookings yet. Start planning your next trip!
            </p>
            <Button onClick={() => window.location.href = "/"} className="bg-gradient-hero text-white hover:opacity-90">
              Book Now
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/30 py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">My Bookings</h1>
          <p className="text-muted-foreground">
            Manage and view all your travel bookings
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {bookings.map((booking) => {
            const isFlightBooking = booking.type === "flight";
            const item = isFlightBooking ? booking.flight : booking.hotel;

            return (
              <Card key={booking.id} className="hover:shadow-hover transition-shadow">
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-center">
                    {/* Booking Info */}
                    <div className="lg:col-span-2">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                          {isFlightBooking ? (
                            <Plane className="w-6 h-6 text-primary" />
                          ) : (
                            <Building className="w-6 h-6 text-primary" />
                          )}
                        </div>
                        <div>
                          <h3 className="font-semibold text-lg">
                            {isFlightBooking ? item.airline : item.name}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            Booking ID: {booking.id}
                          </p>
                        </div>
                      </div>

                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-primary" />
                          <span>
                            {isFlightBooking 
                              ? `${item.departure.city} → ${item.arrival.city}`
                              : `${item.location}, ${booking.destination}`
                            }
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-primary" />
                          <span>
                            {isFlightBooking ? "Departure" : "Check-in"}: {booking.checkIn}
                            {booking.checkOut && ` - Check-out: ${booking.checkOut}`}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4 text-primary" />
                          <span>Travelers: {booking.travelers}</span>
                        </div>
                      </div>
                    </div>

                    {/* Status and Price */}
                    <div className="text-center">
                      <Badge className={`mb-3 ${getStatusColor(booking.status)}`}>
                        {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                      </Badge>
                      <div className="text-2xl font-bold text-primary">
                        ${booking.totalPrice}
                      </div>
                      <div className="text-sm text-muted-foreground">Total paid</div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full"
                        onClick={() => {
                          localStorage.setItem("currentBooking", JSON.stringify(booking));
                          window.location.href = "/confirmation";
                        }}
                      >
                        <Eye className="w-4 h-4 mr-2" />
                        View Details
                      </Button>
                      
                      {booking.status === "confirmed" && (
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full text-destructive hover:text-destructive"
                          onClick={() => handleCancelBooking(booking.id)}
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          Cancel
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Summary Stats */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Booking Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-primary">
                  {bookings.length}
                </div>
                <div className="text-sm text-muted-foreground">Total Bookings</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-success">
                  {bookings.filter(b => b.status === "confirmed").length}
                </div>
                <div className="text-sm text-muted-foreground">Confirmed</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-warning">
                  {bookings.filter(b => b.status === "pending").length}
                </div>
                <div className="text-sm text-muted-foreground">Pending</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-coral">
                  ${bookings.reduce((sum, b) => sum + (b.totalPrice || 0), 0)}
                </div>
                <div className="text-sm text-muted-foreground">Total Spent</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default MyBookings;