import SearchBar from "@/components/SearchBar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Plane, Building, Shield, CreditCard, Clock, Users } from "lucide-react";
import { Link } from "react-router-dom";
import AeroplaneBackgroundImage from "../assets/background3.avif";

const Home = () => {
  return (
    <div className="h-screen">
      {/* Hero Section */}
      <section className="relative text-white py-20 px-4" style={{
  backgroundImage: `url(${AeroplaneBackgroundImage})`,
  backgroundSize: 'cover',
  backgroundPosition: 'center'
}}>
  <div className="absolute inset-0 bg-black/70"></div>
  <div className="relative container mx-auto text-center">
    <h1 className="text-4xl md:text-6xl font-bold mb-6">
      Your Journey Starts Here
    </h1>
    <p className="text-xl md:text-2xl mb-12 text-white/90">
      Book flights and hotels worldwide with ease and confidence
    </p>
    
    {/* Search Bar */}
    <SearchBar />
  </div>
</section>
      {/* Features Section */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">
            Why Choose Tanu's Getaways?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center p-6 hover:shadow-hover transition-shadow">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Secure Booking</h3>
                <p className="text-muted-foreground">
                  Your bookings are protected with industry-leading security and encryption.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-hover transition-shadow">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-coral/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CreditCard className="w-8 h-8 text-coral" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Best Prices</h3>
                <p className="text-muted-foreground">
                  We compare prices across airlines and hotels to find you the best deals.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-hover transition-shadow">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-teal/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-8 h-8 text-teal" />
                </div>
                <h3 className="text-xl font-semibold mb-3">24/7 Support</h3>
                <p className="text-muted-foreground">
                  Our customer support team is available around the clock to help you.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">
            What Would You Like to Book?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="group cursor-pointer hover:shadow-hover transition-all duration-300 overflow-hidden">
              <CardContent className="p-8 text-center bg-gradient-ocean text-white">
                <Plane className="w-16 h-16 mx-auto mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-2xl font-bold mb-3">Book Flights</h3>
                <p className="text-white/90 mb-6">
                  Find the best flights to destinations worldwide
                </p>
                <Link to={'/flights'}>
                <Button variant="secondary" className="w-full">
                  Search Flights
                </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="group cursor-pointer hover:shadow-hover transition-all duration-300 overflow-hidden">
              <CardContent className="p-8 text-center bg-gradient-sunset text-white">
                <Building className="w-16 h-16 mx-auto mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-2xl font-bold mb-3">Book Hotels</h3>
                <p className="text-white/90 mb-6">
                  Discover amazing hotels and accommodations
                </p>
                <Link to={'/hotels'}>
                <Button variant="secondary" className="w-full">
                  Search Hotels
                </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">2M+</div>
              <div className="text-muted-foreground">Happy Travelers</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-coral mb-2">500+</div>
              <div className="text-muted-foreground">Destinations</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-teal mb-2">50K+</div>
              <div className="text-muted-foreground">Hotels</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">99.9%</div>
              <div className="text-muted-foreground">Uptime</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;