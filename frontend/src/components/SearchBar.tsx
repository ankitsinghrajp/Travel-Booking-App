import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon, Search, MapPin, Users } from "lucide-react";
import { format } from "date-fns";

const destinations = [
  "Indore",
  "Mumbai",
  "London",
  "Paris",
  "Dubai",
  "Delhi",
  "Chennai",
  "Sydney",
  "Bangkok",
  "Singapore"
];

const SearchBar = () => {
  const navigate = useNavigate();
  const [destination, setDestination] = useState("");
  const [checkIn, setCheckIn] = useState<Date>();
  const [checkOut, setCheckOut] = useState<Date>();
  const [travelers, setTravelers] = useState("");
  const [bookingType, setBookingType] = useState("");

  const handleSearch = () => {
    if (!destination || !checkIn || !travelers || !bookingType) {
      return;
    }

    const searchParams = new URLSearchParams({
      destination,
      checkIn: format(checkIn, "yyyy-MM-dd"),
      checkOut: checkOut ? format(checkOut, "yyyy-MM-dd") : "",
      travelers,
    });

    if (bookingType === "flight") {
      navigate(`/flights?${searchParams.toString()}`);
    } else {
      navigate(`/hotels?${searchParams.toString()}`);
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-card rounded-xl shadow-travel border">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
        {/* Destination */}
        <div className="lg:col-span-2">
          <label className="block text-sm font-medium text-muted-foreground mb-2">
            <MapPin className="w-4 h-4 inline mr-1" />
            Destination
          </label>
          <Select value={destination} onValueChange={setDestination}>
            <SelectTrigger>
              <SelectValue placeholder="Where to?" />
            </SelectTrigger>
            <SelectContent>
              {destinations.map((dest) => (
                <SelectItem key={dest} value={dest}>
                  {dest}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Check-in Date */}
        <div>
          <label className="block text-sm font-medium text-muted-foreground mb-2">
            <CalendarIcon className="w-4 h-4 inline mr-1" />
            Check-in
          </label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className="w-full justify-start text-left font-normal"
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {checkIn ? format(checkIn, "PPP") : "Select date"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar
                mode="single"
                selected={checkIn}
                onSelect={setCheckIn}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>

        {/* Check-out Date */}
        <div>
          <label className="block text-sm font-medium text-muted-foreground mb-2">
            <CalendarIcon className="w-4 h-4 inline mr-1" />
            Check-out
          </label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className="w-full justify-start text-left font-normal"
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {checkOut ? format(checkOut, "PPP") : "Select date"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar
                mode="single"
                selected={checkOut}
                onSelect={setCheckOut}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>

        {/* Travelers */}
        <div>
          <label className="block text-sm font-medium text-muted-foreground mb-2">
            <Users className="w-4 h-4 inline mr-1" />
            Travelers
          </label>
          <Select value={travelers} onValueChange={setTravelers}>
            <SelectTrigger>
              <SelectValue placeholder="How many?" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1">1 Traveler</SelectItem>
              <SelectItem value="2">2 Travelers</SelectItem>
              <SelectItem value="3">3 Travelers</SelectItem>
              <SelectItem value="4">4 Travelers</SelectItem>
              <SelectItem value="5+">5+ Travelers</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Booking Type */}
        <div>
          <label className="block text-sm font-medium text-muted-foreground mb-2">
            Type
          </label>
          <Select value={bookingType} onValueChange={setBookingType}>
            <SelectTrigger>
              <SelectValue placeholder="Flight/Hotel" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="flight">Flight</SelectItem>
              <SelectItem value="hotel">Hotel</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Search Button */}
      <div className="mt-6">
        <Button
          onClick={handleSearch}
          className="w-full bg-gradient-hero text-white hover:opacity-90 transition-opacity h-12 text-lg font-semibold"
        >
          <Search className="w-5 h-5 mr-2" />
          Search {bookingType === "flight" ? "Flights" : bookingType === "hotel" ? "Hotels" : ""}
        </Button>
      </div>
    </div>
  );
};

export default SearchBar;